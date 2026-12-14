export default function TaskHeader({
    name,
    selectedCount,
    onDelete,
    onLogout
}) {
    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 18
                ? "Good Afternoon"
                : "Good Evening";

    const today = new Date().toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
        <header className="tm-head">
            <div>
                <h1>{greeting}, {name}! 👋</h1>
                <p className="tm-date">Today, {today}</p>
            </div>

            <div className="tm-head-actions">
                <button
                    className="tm-danger"
                    onClick={onDelete}
                    disabled={selectedCount === 0}
                >
                    Delete selected ({selectedCount})
                </button>

                <button className="tm-logout" onClick={onLogout}>
                    Logout
                </button>
            </div>
        </header>
    );
}
