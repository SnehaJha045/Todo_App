import { useState } from "react";

const isSpecialList = (id) => id === "home" || id === "completed";

const PlusIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M12 5v14M5 12h14" />
    </svg>
);

const ShortcutKeys = () => <span className="tm-keys" />;

export default function Sidebar({
    lists,
    activeList,
    counts,
    onSelectList,
    onCreateList,
    onDeleteList
}) {
    const [isCreating, setIsCreating] = useState(false);
    const [newListName, setNewListName] = useState("");
    const [contextMenu, setContextMenu] = useState(null);

    const handleCreate = () => {
        if (!newListName.trim()) return;

        onCreateList(newListName.trim());
        setNewListName("");
        setIsCreating(false);
    };
    const handleRightClick = (e, list) => {
        e.preventDefault();

        if (isSpecialList(list.id)) return;

        setContextMenu({
            id: list.id,
            x: e.clientX,
            y: e.clientY
        });
    };

    return (
        <aside
            className="tm-sidebar"
            aria-label="Lists"
            onClick={() => setContextMenu(null)}
        >
            <div className="tm-sidebar-head">
                <h2>Private</h2>
            </div>

            <div className="tm-lists">
                {lists.map((list) => (
                    <button
                        key={list.id}
                        className="tm-list-item"
                        aria-current={list.id === activeList}
                        onClick={() => onSelectList(list.id)}
                        onContextMenu={(e) => handleRightClick(e, list)}
                    >
                        {list.icon && (
                            <span className="tm-emoji">{list.icon}</span>
                        )}

                        <span className="tm-list-name">{list.name}</span>
                        <span className="tm-count">
                            {counts[list.id] ?? 0}
                        </span>
                    </button>
                ))}

                {isCreating && (
                    <input
                        autoFocus
                        className="tm-list-input"
                        placeholder="List name..."
                        value={newListName}
                        onChange={(e) => setNewListName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleCreate();

                            if (e.key === "Escape") {
                                setIsCreating(false);
                                setNewListName("");
                            }
                        }}
                        onBlur={() => {
                            if (!newListName.trim()) {
                                setIsCreating(false);
                            }
                        }}
                    />
                )}
            </div>

            <button
                className="tm-create"
                onClick={() => setIsCreating(true)}
            >
                <PlusIcon />
                <span className="tm-create-label">Create new list</span>
                <ShortcutKeys />
            </button>

            {contextMenu && (
                <div
                    className="tm-context-menu"
                    style={{
                        position: "fixed",
                        left: contextMenu.x,
                        top: contextMenu.y
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        className="tm-context-delete"
                        onClick={() => {
                            onDeleteList(contextMenu.id);
                            setContextMenu(null);
                        }}
                    >
                        <span>🗑️</span>
                        Delete
                    </button>
                </div>
            )}
        </aside>
    );
}