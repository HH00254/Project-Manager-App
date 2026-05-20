import Button from "./Button";
import { Plus, Folder } from "lucide-react";
export default function ProjectsSidebar({ onStartAddProject, projects, onSelectProject, selectedProjectId }) {
    let cssClasses = `
    w-full 
    text-left 
    px-2 py-1
    rounded-sm 
    my-1 
    text-stone-400
    hover:text-stone-200
    hover:bg-stone-800
`;

    return (
        <>
            <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl" >
                <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">YOUR PROJECTS</h2>
                <div>
                    <Button onClick={onStartAddProject}>
                        <div className="flex items-center gap-2">
                            <Plus className="w-5 h-5 mr-2"/>
                            <span>Add Project </span> 
                        </div>
                    </Button>
                </div>
                <ul className="mt-8">
                    {projects?.map((project) => {
                        if (project.id === selectedProjectId) {
                            cssClasses += ' bg-stone-800 text-stone-200'
                        }
                        else {
                            cssClasses += ' text-stone-400'
                        }

                        return (
                            <li key={`${project.id}-li`}>
                                <Button
                                    id={`project-bt-${project.id}`}
                                    onClick={() => onSelectProject(project.id)}
                                    key={`${project.id}-bt`}
                                    customeClass={cssClasses}
                                >
                                    <div className="flex items-center gap-2">
                                        <h3>{project.title}</h3>
                                        <Folder className="w-4 h-4 text-stone-400" />
                                    </div>
                                    
                                </Button>
                            </li>
                        );
                    })}
                </ul>
            </aside>
        </>);
}