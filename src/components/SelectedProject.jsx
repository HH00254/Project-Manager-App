import Button from "./Button";
import Tasks from "./Tasks";
import Calendar from "./CalendarView";

export default function SelectedProject({
    project,
    onDeleteProject,
    onAddTask,
    onTaskStatusChange,
    onTaskEdit,
    onDeleteTask
}) {

    return (
        <article >

            <section className="w-[50rem]  bg-white rounded-2xl p-6 shadow-sm border-2 border-stone-200 shadow-stone-300">

                <header className="pb-4 mb-4 border-b-2">

                    <div className="flex items-center justify-between">

                        <h1 className="text-3xl font-bold text-stone-600 mb-2">
                            {project.title}
                        </h1>

                        <Button onClick={onDeleteProject}>
                            Delete
                        </Button>

                    </div>

                </header>
                <div className="border-b-2 pb-4 mb-6">
                    <h2 className="text-2xl font-bold text-stone-600 mb-2">
                        Project Outline
                    </h2>
                    <p className="text-2xl  text-stone-500 mb-2">
                        {project.description}
                    </p>
                </div>
                

                <Tasks
                    project={project}
                    onAddTask={onAddTask}
                    onTaskStatusChange={onTaskStatusChange}
                    onTaskEdit={onTaskEdit}
                    onDeleteTask={onDeleteTask}
                />

            </section>

        </article>
    );
}