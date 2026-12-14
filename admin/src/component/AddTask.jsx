
import { useState, useEffect } from "react";
import "../AddTask.css";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const pad = (n) => String(n).padStart(2, "0");

const toDateString = (date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const toMinutes = (value) => {
    if (!value) return 0;
    const [h, m] = value.split(":").map(Number);
    return h * 60 + m;
};

const dotted = (value) => (value ? value.replace(":", ".") : "--.--");

const to12h = (value) => {
    if (!value) return "";
    const [h, m] = value.split(":").map(Number);
    const suffix = h >= 12 ? "PM" : "AM";
    const display = h % 12 === 0 ? 12 : h % 12;
    return `${display}${m ? `:${pad(m)}` : ""} ${suffix}`;
};

const HOUR_CELLS = Array.from({ length: 18 }, (_, i) => i + 5);

const CalendarIcon = ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="5" width="17" height="15" rx="3" />
        <path d="M8 3v4M16 3v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </svg>
);

const NotesIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="3" width="14" height="18" rx="3" />
        <path d="M9 9h6M9 13h6" />
    </svg>
);

const Chevron = ({ dir }) => (
    <svg width="16" height="16" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2.4"
        strokeLinecap="round" strokeLinejoin="round">
        <path d={
            dir === "left"
                ? "m15 6-6 6 6 6"
                : dir === "right"
                    ? "m9 6 6 6-6 6"
                    : "m6 9 6 6 6-6"
        } />
    </svg>
);

function AddTaskModal({
    title,
    setTitle,
    lists = [],
    selectedList,
    setSelectedList,
    dueDate,
    setDueDate,
    timeFrom,
    setTimeFrom,
    timeUntil,
    setTimeUntil,
    onAdd,
    onClose
}) {
    const [view, setView] = useState("calendar");

    const [currentMonth, setCurrentMonth] = useState(
        dueDate ? new Date(`${dueDate}T12:00:00`) : new Date()
    );

    // Start with empty time values so the user chooses both.
    const [draftFrom, setDraftFrom] = useState(timeFrom || "");
    const [draftUntil, setDraftUntil] = useState(timeUntil || "");

    // Set today's date if no date is selected.
    useEffect(() => {
        if (!dueDate) {
            setDueDate(toDateString(new Date()));
        }
    }, []);

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const monthLabel = currentMonth.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });

    const firstWeekday = new Date(year, month, 1).getDay();

    const calendarCells = Array.from({ length: 42 }, (_, i) => {
        const date = new Date(year, month, 1 - firstWeekday + i);

        return {
            date,
            value: toDateString(date),
            inMonth: date.getMonth() === month
        };
    });

    const changeMonth = (amount) => {
        setCurrentMonth(new Date(year, month + amount, 1));
    };

    const dateChip = dueDate
        ? new Date(`${dueDate}T12:00:00`).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long"
        })
        : null;

    const timeChip = timeFrom && timeUntil
        ? `${to12h(timeFrom)} - ${to12h(timeUntil)}`
        : "Select time";

    // Select From first, then Until.
    const pickHour = (hour) => {
        const value = `${pad(hour)}:00`;

        if (!draftFrom || draftUntil) {
            setDraftFrom(value);
            setDraftUntil("");
            return;
        }

        if (toMinutes(value) < toMinutes(draftFrom)) {
            setDraftUntil(draftFrom);
            setDraftFrom(value);
        } else if (value === draftFrom) {
            setDraftUntil("");
        } else {
            setDraftUntil(value);
        }
    };

    const hourState = (hour) => {
        const value = `${pad(hour)}:00`;

        if (value === draftFrom) return "from";
        if (value === draftUntil) return "until";

        if (
            draftFrom &&
            draftUntil &&
            toMinutes(value) > toMinutes(draftFrom) &&
            toMinutes(value) < toMinutes(draftUntil)
        ) {
            return "range";
        }

        return "";
    };

    const canSetTime =
        draftFrom &&
        draftUntil &&
        toMinutes(draftFrom) < toMinutes(draftUntil);

    const confirmTime = () => {
        if (!canSetTime) return;

        setTimeFrom(draftFrom);
        setTimeUntil(draftUntil);
        setView("calendar");
    };

    const currentList = lists.find(
        (list) => String(list.id) === String(selectedList)
    );

    return (
        <div className="atm-overlay" onClick={onClose}>
            <div
                className="atm-modal"
                role="dialog"
                aria-label="Create new task"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="atm-title-row">
                    <span className="atm-title-box" />

                    <input
                        autoFocus
                        className="atm-title-input"
                        type="text"
                        placeholder="Create new task"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") onAdd();
                        }}
                    />

                    {dateChip && <span className="atm-chip">{dateChip}</span>}
                    {timeFrom && timeUntil && (
                        <span className="atm-chip">{timeChip}</span>
                    )}
                </div>

                <div className="atm-options">
                    <label className="atm-select">
                        <span className={`atm-list-box ${currentList?.box || ""}`} />

                        <select
                            value={selectedList}
                            onChange={(e) => setSelectedList(e.target.value)}
                        >
                            <option value="">No list</option>
                            {lists.map((list) => (
                                <option key={list.id} value={list.id}>
                                    {list.name}
                                </option>
                            ))}
                        </select>

                        <Chevron />
                    </label>

                    <button
                        type="button"
                        className={`atm-square ${view === "calendar" ? "active" : ""}`}
                        aria-label="Choose date"
                        onClick={() => setView("calendar")}
                    >
                        <CalendarIcon />
                    </button>

                    <button
                        type="button"
                        className={`atm-square ${view === "time" ? "active" : ""}`}
                        aria-label="Choose time"
                        onClick={() => setView("time")}
                    >
                        <NotesIcon />
                    </button>
                </div>

                <div className="atm-month">
                    <button
                        type="button"
                        className="atm-round"
                        onClick={() => changeMonth(-1)}
                    >
                        <Chevron dir="left" />
                    </button>

                    <span className="atm-month-label">
                        <CalendarIcon size={16} />
                        {monthLabel}
                    </span>

                    <button
                        type="button"
                        className="atm-round"
                        onClick={() => changeMonth(1)}
                    >
                        <Chevron dir="right" />
                    </button>
                </div>

                {view === "calendar" && (
                    <>
                        <div className="atm-grid atm-calendar">
                            {WEEKDAYS.map((day) => (
                                <span key={day} className="atm-weekday">
                                    {day}
                                </span>
                            ))}

                            {calendarCells.map((cell) => (
                                <button
                                    type="button"
                                    key={cell.value}
                                    disabled={!cell.inMonth}
                                    className={`atm-day ${
                                        cell.inMonth ? "" : "muted"
                                    } ${
                                        dueDate === cell.value ? "selected" : ""
                                    }`}
                                    onClick={() => setDueDate(cell.value)}
                                >
                                    {cell.date.getDate()}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="atm-soft"
                            onClick={() => setView("time")}
                        >
                            Choose time
                        </button>
                    </>
                )}

                {view === "time" && (
                    <>
                        <div className="atm-range">
                            <div>
                                <small>FROM</small>
                                <span className="atm-range-pill">
                                    {dotted(draftFrom)}
                                </span>
                            </div>

                            <span className="atm-range-dash">-</span>

                            <div>
                                <small>UNTIL</small>
                                <span className="atm-range-pill">
                                    {dotted(draftUntil)}
                                </span>
                            </div>
                        </div>

                        <div className="atm-grid atm-hours">
                            {HOUR_CELLS.map((hour) => (
                                <button
                                    type="button"
                                    key={hour}
                                    className={`atm-hour ${hourState(hour)}`}
                                    onClick={() => pickHour(hour)}
                                >
                                    {pad(hour)}.00
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="atm-soft"
                            disabled={!canSetTime}
                            onClick={confirmTime}
                        >
                            Confirm time
                        </button>
                    </>
                )}

                <button
                    type="button"
                    className="atm-save"
                    onClick={onAdd}
                    disabled={!title.trim()}
                >
                    Save Changes
                </button>
            </div>
        </div>
    );
}

export default AddTaskModal;


