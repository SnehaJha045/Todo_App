const ShortcutKeys = () => <span className="tm-keys" />;

export default function FloatingBar({ open, onToggle }) {
    return (
        <button className="tm-fab-bar" onClick={onToggle}>
            <span className="tm-fab-label">
                <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    style={{
                        transform: open ? "none" : "rotate(45deg)",
                        transition: "transform .15s"
                    }}
                >
                    <path d="M6 6l12 12M18 6 6 18" />
                </svg>
                Create new task
            </span>

            <ShortcutKeys />
        </button>
    );
}
