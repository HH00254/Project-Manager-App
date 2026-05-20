import { FaCheck, FaTimes } from "react-icons/fa";

export default function StatusIcons({ task, onStatusChange }) {
    return (
        <div className="flex gap-3">

            {/* Complete */}
            <button
                onClick={() => onStatusChange(task)}
                className={`
                    w-5 h-5 rounded-md
                    flex items-center justify-center
                    border-2 transition
                    ${
                        task?.isCompleted
                            ? "bg-green-500 border-green-500"
                            : "border-green-500"
                    }
                `}
            >
                <FaCheck
                    className={
                        task?.isCompleted
                            ? "text-white"
                            : "text-green-500"
                    }
                />
            </button>

            {/* Incomplete */}
            <button
                onClick={() => onStatusChange(task)}
                className={`
                    w-5 h-5 rounded-md
                    flex items-center justify-center
                    border-2 transition
                    ${
                        task?.isCompleted === false
                            ? "bg-red-500 border-red-500"
                            : "border-red-500"
                    }
                `}
            >
                <FaTimes
                    className={
                        task?.isCompleted === false
                            ? "text-white"
                            : "text-red-500"
                    }
                />
            </button>

        </div>
    );
}