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

    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");

    function handleAddTask() {
        const enteredTitle = title.current.value.trim();
        const enteredDescription = description.current.value.trim();
        const enteredDateDue = dateDue.current.value.trim();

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
            description: enteredDescription,
            dateDue: new Date (enteredDateDue)
        });

        onAddTask(task);

        title.current.value = "";
        description.current.value = "";
        dateDue.current.value = "";
    }

    function handleEditTask(task) {
        activeTask.current = task;

        setEditTitle(task.title);

        setEditDescription(
            task.description
        );

        editModal.current.open();
    }

    function handleSaveTaskEdit() {

        if (!activeTask.current) {
            return;
        }

        const updatedTask = {
            ...activeTask.current,
            title: editTitle.trim(),
            description:
                editDescription.trim()
        };

        onTaskEdit(updatedTask);

        setEditTitle("");
        setEditDescription("");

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
                    Please fill in both
                    fields.
                </p>

            </Modal>


            {/* Edit Modal */}

            <Modal
                ref={editModal}
                buttonCaption="Save"
                onSubmit={
                    handleSaveTaskEdit
                }
                onClose={() =>
                    editModal.current.close()
                }
            >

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
                ">

                    <div className="
                        flex
                        justify-between
                    ">

                        <h3 className="
                            text-2xl
                            font-bold
                            text-stone-600
                            mb-2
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
                    <Input label="Due Date" inputFieldName="new-project-dateDue" type='date' ref={dateDue} />

                </div>


                <section className="border-b-2">

                    <h4 className="
                        text-2xl
                        font-bold
                        text-stone-600
                        mt-8
                        mb-2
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
                        ))}

                    </ul>

                </section>

            </section>
        </>
    );
}