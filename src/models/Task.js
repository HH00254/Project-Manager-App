import EventModal from "./EventModal.js";

class Task {
    constructor({
        id,
        title,
        description,
        isActive = true,
        dateCreated = new Date(),
        dateDue = null,
        dateCompleted = null,
        isCompleted = false
    }) {
        this.id = id;
        this.title = title;
        this.description = description;

        this.isActive = isActive;

        this.dateCreated = dateCreated;
        this.dateDue = dateDue;
        this.dateCompleted = dateCompleted;

        this.isCompleted = isCompleted;
        this.taskEvent = null;
    }

    markComplete() {
        this.isCompleted = true;
        this.dateCompleted = new Date();
    }

    markIncomplete() {
        this.isCompleted = false;
        this.dateCompleted = null;
    }

    edit({ title, description }) {
        if (title !== undefined || description !== undefined) {
            this.title = title;
        }

        if (description !== undefined) {
            this.description = description;
        }
    }

    createEvent() {

        this.taskEvent = new EventModal({

            id: this.id,

            title: this.title,

            start:
                this.taskEvent?.start ??
                new Date(),

            end: this.dateDue
        });

        return this.taskEvent;
    }

    removeEvent() {
        this.taskEvent = null;
    }
}

export default Task;