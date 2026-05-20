import {
    Calendar,
    dateFnsLocalizer
} from 'react-big-calendar';

import {
    format,
    parse,
    startOfWeek,
    getDay
} from 'date-fns';
import { enUS } from 'date-fns/locale';

import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = {
    'en-US': enUS
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
});

export default function CalendarView({ events }) {

    console.log(events);

    return (
        <article
            className="
                w-[54rem]
                h-[700px]
                bg-white
                rounded-2xl
                p-6
                shadow-sm
                border-2
                border-stone-200
            "
        >
            <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{
                    height: "100%"
                }}
            />
        </article>
    );

}