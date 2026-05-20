export default function Button({customeClass, children, ...restProps}) {
    const buttonCssClass = `
        px-4
        py-2
        text-xs
        md:text-base
        rounded-md
        bg-stone-700
        text-stone-400
        hover:bg-stone-600
        hover:text-stone-100`;

    return (
        <button 
            className={`${buttonCssClass} ${customeClass ?? ''}`} 
            {...restProps}
        >
            {children}
        </button>
    );
}