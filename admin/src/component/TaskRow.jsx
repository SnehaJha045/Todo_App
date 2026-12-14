const AVATAR_COLORS = ["#ffd321", "#f0a8a8", "#8a3df2", "#2f6bff", "#ff5a14"];

const ClockIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
    </svg>
);

export default function TaskRow({ task, selected, onSelect, listName }) {
    const members = Array.isArray(task.members) ? task.members : [];

    return (
        <li className={`tm-task ${selected ? "selected" : ""}`}>
            <input
                type="checkbox"
                className="tm-check"
                checked={selected}
                onChange={() => onSelect(task._id)}
                aria-label={`Select ${task.title}`}
            />

            <span className="tm-title">{task.title}</span>

            {task.tag && (
                <span className="tm-tag"># {task.tag}</span>
            )}

            <span className="tm-spacer" />

            {members.length > 0 && (
                <span className="tm-avatars">
                    {members.map((member, i) => (
                        <span
                            key={i}
                            className="tm-face"
                            style={{
                                background:
                                    AVATAR_COLORS[i % AVATAR_COLORS.length]
                            }}
                        >
                            {String(member).slice(0, 2).toUpperCase()}
                        </span>
                    ))}
                </span>
            )}

            {listName && (
                <span className="tm-list-label">{listName}</span>
            )}

            {task.timeFrom && task.timeUntil && (
                <span className="tm-time">
                    <ClockIcon />
                    {task.timeFrom.replace(":", ".")} -{" "}
                    {task.timeUntil.replace(":", ".")}
                </span>
            )}
        </li>
    );
}
