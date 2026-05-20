class EventModel {
    constructor({
        id,
        title,
        start,
        end
    }) {

        this.id = id;
        this.title = title;

        this.start = start;
        this.end = end;
    }

    // ====================
    // Setters
    // ====================

    set title(value) {

        if (!value?.trim()) {
            throw new Error(
                "Event title cannot be empty"
            );
        }

        this._title = value;
    }

    set start(date) {

        if (!(date instanceof Date)) {
            throw new Error(
                "Start must be a Date object"
            );
        }

        this._start = date;
    }

    set end(date) {

        if (!(date instanceof Date)) {
            throw new Error(
                "End must be a Date object"
            );
        }

        if (
            this._start &&
            date < this._start
        ) {
            throw new Error(
                "End date cannot occur before start date"
            );
        }

        this._end = date;
    }

    // ====================
    // Getters
    // ====================

    get title() {
        return this._title;
    }

    get start() {
        return this._start;
    }

    get end() {
        return this._end;
    }

    // id can stay simple

    // ====================
    // Helpers
    // ====================

    update({
        title,
        start,
        end
    }) {

        if (title !== undefined) {
            this.title = title;
        }

        if (start !== undefined) {
            this.start = start;
        }

        if (end !== undefined) {
            this.end = end;
        }
    }

    durationInDays() {

        const msPerDay =
            1000 * 60 * 60 * 24;

        return Math.ceil(
            (this.end - this.start) /
            msPerDay
        );
    }

    toJSON() {

        return {
            id: this.id,
            title: this.title,
            start: this.start,
            end: this.end
        };
    }
}

export default EventModel;