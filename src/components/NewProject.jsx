import Input from "./Input";
import Button from "./Button";
import Modal from "./Modal";
import { useRef } from "react";
import Project from "../models/Project";

export default function NewProject({ onAddProject, onCancelProject }) {
    const modal = useRef();

    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    function handleSave() {
        const enteredTitle = title.current.value;
        const enteredDescription = description.current.value;
        const enteredDueDate = dueDate.current.value;

        //If any input for a project is invalid show modal and then exit the function.
        if (
            String(enteredTitle).trim() === '' ||
            String(enteredDescription).trim() === '' ||
            String(enteredDueDate).trim() === '') {
            modal.current.open();
            return;
        }

        onAddProject(new Project(
            null,
            enteredTitle,
            enteredDescription,
            enteredDueDate,
             []
        ));
    }

    return (
        <>
            <Modal ref={modal} buttonCaption={'Close'}>
                <h2 className="text-xl font-bold text-stone-900 my-4">
                    Invalid Input
                </h2>
                <ul className='text-stone-800'>
                    <li className="mb-4">Oops.... Loks like you forgot to enter a value.</li>
                    <li className="mb-4">Please fill in all fields within the create project form.</li>
                </ul>

            </Modal>
            <article className="w-[50rem] bg-white rounded-2xl p-6 shadow-sm border-2 border-stone-200 shadow-stone-300">
                <h2 className="text-xl font-bold text-stone-900 my-4">
                    New Project
                </h2>
        
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
                    <menu className="flex items-center justify-end gap-4 my-4">
                        <li>
                            <Button
                                onClick={onCancelProject}
                                customeClass="text-stone-600 hover:text-stone-950"
                            >
                                Cancel
                            </Button>
                        </li>
                        <li>
                            <Button onClick={handleSave}>
                                Save
                            </Button>
                        </li>
                    </menu>
                    <ul>
                        <Input label="Title" inputFieldName="new-project-title" type='text' ref={title} />
                        <Input label="Description" inputFieldName="new-project-Description" type='text' ref={description} isTextarea />
                        <Input label="Due Date" inputFieldName="new-project-dueDate" type='date' ref={dueDate} />
                    </ul>
                </section>
            </article>
        </>
    );
}