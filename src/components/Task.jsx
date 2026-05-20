import Button from "./Button";
import StatusIcons from "./StatusIcons";
import { Trash2, Pencil } from "lucide-react";

export default function Task({
    task,
    onDeleteTask,
    onTaskStatusChange,
    onEditTask
}) {

    return (

            <article
                className="
                bg-white
                rounded-2xl
                border
                border-stone-200
                shadow-sm
                hover:shadow-md
                transition
                p-5
            "
            >

                <header className="flex items-start justify-between gap-4">

                    <div className="flex-1">

                        <h4 className="
                            text-xl
                            font-semibold
                            text-stone-800
                        ">
                            {task.title}
                        </h4>

                        <p className="text-stone-600 leading-relaxed">
                            {"Date Created: " +
                                task.dateCreated.toLocaleDateString()}
                        </p>

                        <p className="text-stone-600 leading-relaxed">
                            {"Due Date: " +
                                (task.dateDue.toLocaleDateString())}
                        </p>

                        <p className="text-stone-600 leading-relaxed">
                            {"Date Completed: " +
                                (task.isCompleted
                                    ? task.dateCompleted.toLocaleDateString()
                                    : "")}
                        </p>

                        <div
                            className="
                            flex
                            items-center
                            gap-2
                            text-stone-600
                            text-sm
                            mt-2
                        "
                        >
                            <span>
                                Completed:
                            </span>

                            <StatusIcons
                                task={task}
                                onStatusChange={
                                    onTaskStatusChange
                                }
                            />
                        </div>

                    </div>

                    <Button
                        onClick={() =>
                            onEditTask(task)
                        }
                    >
                        <div className="flex items-center gap-2">
                            <Pencil className="w-5 h-5" />
                            <span>Edit</span>
                        </div>
                    </Button>

                    <Button
                        onClick={() =>
                            onDeleteTask(task)
                        }
                    >
                        <div className="flex items-center gap-2">
                            <Trash2 className="w-5 h-5 text-white" />
                            <span>Delete</span>
                        </div>
                    </Button>

                </header>

                <hr className="my-4 border-stone-200" />

                <section>

                    <p className="
                        text-stone-600
                        leading-relaxed
                    ">
                        {task.description}
                    </p>

                </section>

            </article>

    );
}