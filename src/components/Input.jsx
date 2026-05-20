export default function Input({ label, inputFieldName, isTextarea, ...restProps }) {
    const inputsCssClasses =`
        w-full 
        p-1 
        border-b-2
        rounded-sm
        border-stone-300
        bg-stone-200
        text-stone-600
        focus:outline-none
        focus:border-stone-600`;

    return (
        <>
            <li className="flex flex-col gap-1 my-4">
                <label htmlFor={inputFieldName} className="text-sm font-bold uppercase text-stone-500">{label}</label>
                {isTextarea ?
                    <textarea name={inputFieldName} id={inputFieldName} {...restProps} className={inputsCssClasses} /> :
                    <input    name={inputFieldName} id={inputFieldName} {...restProps} className={inputsCssClasses} />
                }
            </li>
        </>
    );
}