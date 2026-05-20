import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useImperativeHandle, useRef } from "react";
import Button from "./Button";

export default function Modal({ ref, children, buttonCaption, onClose, onSubmit}) {
    const dialog = useRef();

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal();
            },
            close() {
                dialog.current.close();
            }
        };
    });

    return createPortal(
        <dialog ref={dialog} className="backdrop:bg-stone-900/90 p-4 rounded-md shadow-md">
            <div className="flex gap-4">
                {children}
                <button
                    onClick={onClose}
                    className="
                    absolute
                    top-4
                    right-4
                    p-1
                    rounded-full
                    hover:bg-stone-100
                    transition
                    "
                >
                    <X className="w-6 h-6 text-stone-600" />
                </button>
            </div>

            <form method="dialog" className="mt-4 text-right">
                <Button
                    onClick={onSubmit}
                >
                    {buttonCaption}
                </Button>
            </form>
        </dialog>,
        document.getElementById('modal-root')
    );
}