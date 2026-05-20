class Project {

    constructor(
        id = null,
        title,
        description,
        dueDate = null,
        tasks = []
    ) {

        this._id = id;

        this._title = title;

        this._description = description;

        this._dueDate =
            dueDate
                ? new Date(dueDate)
                : null;

        this._tasks =
            Array.isArray(tasks)
                ? tasks
                : [];

    }

    // ====================
    // Getters
    // ====================

    get id() {
        return this._id;
    }

    get title() {
        return this._title;
    }

    get description() {
        return this._description;
    }

    get dueDate() {
        return this._dueDate;
    }

    get tasks() {
        return this._tasks;
    }

    // ====================
    // Setters
    // ====================

    set id(value) {
        this._id = value;
    }

    set title(value) {

        if (!value?.trim()) {
            throw new Error(
                "Project title cannot be empty"
            );
        }

        this._title = value;
    }

    set description(value) {
        this._description = value;
    }

    set dueDate(value) {

        if (!value) {
            this._dueDate = null;
            return;
        }

        const date =
            new Date(value);

        if (isNaN(date)) {
            throw new Error(
                "Invalid date"
            );
        }

        this._dueDate = date;
    }

    set tasks(tasks) {

        if (!Array.isArray(tasks)) {
            throw new Error(
                "Tasks must be an array"
            );
        }

        this._tasks = tasks;
    }

    // ====================
    // Task Helpers
    // ====================

    addTask(task) {
        this._tasks.push(task);
    }

    removeTask(taskId) {

        this._tasks =
            this._tasks.filter(
                task => task.id !== taskId
            );
    }

    getTask(taskId) {

        return this._tasks.find(
            task => task.id === taskId
        );
    }

    // ====================
    // Event Helpers
    // ====================

    // ====================
    // General Helpers
    // ====================

    totalTasks() {
        return this._tasks.length;
    }
}

export default Project;