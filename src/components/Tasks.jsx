import Input from "./Input";
import Button from "./Button";
import Modal from "./Modal";
import { useRef, useState } from "react";
import Task from "./Task";
import TaskModel from "../models/Task";

export default function Tasks({
    project,
    onAddTask,
    onDeleteTask,
    onTaskStatusChange,
    onTaskEdit
}) {

    const modal = useRef();
    const editModal = useRef();
    const activeTask = useRef();

    const title = useRef();
    const description = useRef();
    const dateDue = useRef();

    // Edit States

    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editDateDue, setEditDateDue] = useState("");
    const [editDateCreated, setEditDateCreated] = useState("");

    // Add Task

    function handleAddTask() {

        const enteredTitle =
            title.current.value.trim();

        const enteredDescription =
            description.current.value.trim();

        const enteredDateDue =
            dateDue.current.value.trim();

        if (
            enteredTitle === "" ||
            enteredDescription === "" ||
            enteredDateDue === ""
        ) {

            modal.current.open();

            return;
        }

        const task = new TaskModel({

            id: crypto.randomUUID(),

            title: enteredTitle,

            description:
                enteredDescription,

            dateCreated: new Date(),

            dateDue: new Date(
                enteredDateDue
            )

        });

        onAddTask(task);

        title.current.value = "";
        description.current.value = "";
        dateDue.current.value = "";
    }

    // Edit Task

    function handleEditTask(task) {

        activeTask.current = task;

        setEditTitle(task.title);

        setEditDescription(
            task.description
        );

        setEditDateDue(
            task.dateDue
                ? new Date(task.dateDue)
                    .toISOString()
                    .split("T")[0]
                : ""
        );

        setEditDateCreated(
            task.dateCreated
                ? new Date(task.dateCreated)
                    .toLocaleDateString()
                : "Unknown"
        );

        editModal.current.open();
    }

    // Save Edit

    function handleSaveTaskEdit() {

        if (!activeTask.current) {
            return;
        }

        const updatedTask = {

            ...activeTask.current,

            title: editTitle.trim(),

            description:
                editDescription.trim(),

            dateDue: editDateDue
                ? new Date(editDateDue)
                : null
        };

        onTaskEdit(updatedTask);

        setEditTitle("");
        setEditDescription("");
        setEditDateDue("");
        setEditDateCreated("");

        activeTask.current = null;

        editModal.current.close();
    }

    return (
        <>

            {/* Validation Modal */}

            <Modal
                ref={modal}
                buttonCaption="Close"
                onClose={() =>
                    modal.current.close()
                }
            >

                <p className="text-stone-600">
                    Please fill in all fields.
                </p>

            </Modal>

            {/* Edit Modal */}

            <Modal
                ref={editModal}
                buttonCaption="Save Changes"
                onSubmit={
                    handleSaveTaskEdit
                }
                onClose={() =>
                    editModal.current.close()
                }
            >

                <div className="
                    w-[42rem]
                    max-w-full
                ">

                    <header className="
                        border-b
                        border-stone-200
                        pb-4
                        mb-6
                    ">

                        <h2 className="
                            text-3xl
                            font-bold
                            text-stone-700
                        ">
                            Edit Task
                        </h2>

                        <p className="
                            text-stone-500
                            mt-1
                        ">
                            Update task details and deadlines.
                        </p>

                    </header>

                    <div className="space-y-5">

                        <Input
                            label="Task Title"
                            inputFieldName="edit-task-title"
                            type="text"
                            value={editTitle}
                            onChange={(e) =>
                                setEditTitle(
                                    e.target.value
                                )
                            }
                        />

                        <Input
                            label="Task Description"
                            inputFieldName="edit-task-description"
                            type="text"
                            value={
                                editDescription
                            }
                            onChange={(e) =>
                                setEditDescription(
                                    e.target.value
                                )
                            }
                            isTextarea
                        />

                        <div className="
                            grid
                            grid-cols-2
                            gap-4
                        ">

                            <Input
                                label="Due Date"
                                inputFieldName="edit-task-dateDue"
                                type="date"
                                value={editDateDue}
                                onChange={(e) =>
                                    setEditDateDue(
                                        e.target.value
                                    )
                                }
                            />

                            <div>

                                <label className="
                                    text-sm
                                    font-semibold
                                    text-stone-500
                                    uppercase
                                    tracking-wide
                                    mb-2
                                    block
                                ">
                                    Date Created
                                </label>

                                <div className="
                                    bg-stone-100
                                    border
                                    border-stone-200
                                    rounded-lg
                                    px-4
                                    py-3
                                    text-stone-600
                                ">
                                    {editDateCreated}
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </Modal>

            {/* Main Content */}

            <section
                className="
                    bg-white
                    rounded-2xl
                    p-6
                    shadow-sm
                    border
                    border-stone-200
                "
            >

                <div className="
                    flex
                    justify-between
                    flex-col
                    border-b-2
                    pb-6
                ">

                    <div className="
                        flex
                        justify-between
                        items-center
                        mb-4
                    ">

                        <h3 className="
                            text-2xl
                            font-bold
                            text-stone-600
                        ">
                            Tasks
                        </h3>

                        <Button
                            onClick={
                                handleAddTask
                            }
                        >
                            Add Task
                        </Button>

                    </div>

                    <div className="space-y-4">

                        <Input
                            label="Task Title"
                            inputFieldName="new-task-title"
                            type="text"
                            ref={title}
                        />

                        <Input
                            label="Task Description"
                            inputFieldName="new-task-description"
                            type="text"
                            ref={description}
                            isTextarea
                        />

                        <Input
                            label="Due Date"
                            inputFieldName="new-project-dateDue"
                            type="date"
                            ref={dateDue}
                        />

                    </div>

                </div>

                {/* Task List */}

                <section className="pt-6">

                    <h4 className="
                        text-2xl
                        font-bold
                        text-stone-600
                        mb-4
                    ">
                        Active Tasks
                    </h4>

                    <ul>

                        {project?.tasks?.map(
                            task => (
                                <li
                                    className="mb-4"
                                    key={task.id}
                                >

                                    <Task
                                        task={task}
                                        onDeleteTask={
                                            onDeleteTask
                                        }
                                        onTaskStatusChange={
                                            onTaskStatusChange
                                        }
                                        onEditTask={
                                            handleEditTask
                                        }
                                    />

                                </li>
                            )
                        )}

                    </ul>

                </section>

            </section>

        </>
    );
}