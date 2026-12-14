// export default Todo;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../services/api";
import "../Todo.css";
import AddTaskModal from "../component/AddTask";

/* ------------------------------------------------------------------ */
/* Default Lists                                                       */
/* ------------------------------------------------------------------ */

const SPECIAL_LISTS = [
    { id: "home", name: "Home", icon: "🏠" },
    { id: "completed", name: "Completed" }
];

const DEFAULT_DB_LISTS = [
    { name: "Personal", box: "purple" },
    { name: "Work", box: "blue" }
];

const AVATAR_COLORS = ["#ffd321", "#f0a8a8", "#8a3df2", "#2f6bff", "#ff5a14"];

const isSpecialList = (id) => id === "home" || id === "completed";

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const ClockIcon = () => (
    <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
    >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
    </svg>
);

const PlusIcon = () => (
    <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
    >
        <path d="M12 5v14M5 12h14" />
    </svg>
);

function ShortcutKeys() {
    return <span className="tm-keys" />;
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                             */
/* ------------------------------------------------------------------ */

function Sidebar({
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

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function TaskHeader({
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

/* ------------------------------------------------------------------ */
/* Task Row                                                            */
/* ------------------------------------------------------------------ */

function TaskRow({ task, selected, onSelect, listName }) {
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

/* ------------------------------------------------------------------ */
/* Floating Bar                                                        */
/* ------------------------------------------------------------------ */

function FloatingBar({ open, onToggle }) {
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

/* ------------------------------------------------------------------ */
/* Main Todo Component                                                 */
/* ------------------------------------------------------------------ */

function Todo({ user }) {
    const navigate = useNavigate();

    // Task states
    const [title, setTitle] = useState("");
    const [tasks, setTasks] = useState([]);
    const [selectedTasks, setSelectedTasks] = useState([]);

    // New task modal states
    const [selectedList, setSelectedList] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [timeFrom, setTimeFrom] = useState("");
    const [timeUntil, setTimeUntil] = useState("");

    // UI states
    const [showAddTask, setShowAddTask] = useState(false);
    const [activeList, setActiveList] = useState("home");

    // Dynamic lists
    const [lists, setLists] = useState(SPECIAL_LISTS);

    // API URLs
    const API = `${API_URL}/tasks`;
    const LIST_API = `${API_URL}/lists`;

    const displayName = user?.name || user?.username || "there";

    // Open modal with active list preselected
    const openAddTask = () => {
        setSelectedList(
            isSpecialList(activeList) ? "" : activeList
        );
        setShowAddTask(true);
    };

    /* -------------------------------------------------------------- */
    /* GET: Fetch Tasks                                                */
    /* -------------------------------------------------------------- */

    const fetchTasks = async () => {
        try {
            const response = await fetch(API, {
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok) {
                console.error("Error fetching tasks:", data.message);
                return;
            }

            setTasks(data.tasks || []);

        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    /* -------------------------------------------------------------- */
    /* GET: Fetch Lists                                                */
    /* -------------------------------------------------------------- */

    const fetchLists = async () => {
        try {
            let response = await fetch(LIST_API, {
                credentials: "include"
            });

            let data = await response.json();

            if (!response.ok) {
                console.error("Error fetching lists:", data.message);
                return;
            }

            if (!Array.isArray(data.lists)) {
                console.error("Invalid lists response");
                return;
            }

            // Create missing default lists
            for (const defaultList of DEFAULT_DB_LISTS) {
                const exists = data.lists.some(
                    (list) =>
                        list.name.toLowerCase() ===
                        defaultList.name.toLowerCase()
                );

                if (!exists) {
                    const createResponse = await fetch(LIST_API, {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            name: defaultList.name
                        })
                    });

                    if (!createResponse.ok) {
                        const errorData = await createResponse.json();
                        console.error(errorData.message);
                    }
                }
            }

            // Fetch lists again
            response = await fetch(LIST_API, {
                credentials: "include"
            });

            data = await response.json();

            if (!response.ok || !Array.isArray(data.lists)) {
                console.error("Could not refresh lists");
                return;
            }

            const databaseLists = data.lists.map((list) => {
                const defaultList = DEFAULT_DB_LISTS.find(
                    (item) =>
                        item.name.toLowerCase() ===
                        list.name.toLowerCase()
                );

                return {
                    id: list._id,
                    name: list.name,
                    box: defaultList?.box || "purple",
                    icon: defaultList?.icon
                };
            });

            setLists([...SPECIAL_LISTS, ...databaseLists]);

        } catch (error) {
            console.error("Error fetching lists:", error);
        }
    };

    /* -------------------------------------------------------------- */
    /* Initial Data Fetch                                              */
    /* -------------------------------------------------------------- */

    useEffect(() => {
        if (user?._id) {
            fetchLists();
            fetchTasks();
        }
    }, [user?._id]);

    /* -------------------------------------------------------------- */
    /* Keyboard Shortcut                                               */
    /* -------------------------------------------------------------- */

    useEffect(() => {
        const onKeyDown = (e) => {
            if (
                (e.metaKey || e.ctrlKey) &&
                e.key.toLowerCase() === "n"
            ) {
                e.preventDefault();
                openAddTask();
            }

            if (e.key === "Escape") {
                setShowAddTask(false);
            }
        };

        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [activeList]);

    /* -------------------------------------------------------------- */
    /* POST: Add Task                                                  */
    /* -------------------------------------------------------------- */

    const addTask = async () => {
        if (!title.trim()) {
            alert("Please enter a task");
            return;
        }

        try {
            const response = await fetch(API, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title.trim(),
                    listId: selectedList || null,
                    dueDate: dueDate || "",
                    timeFrom: timeFrom || "",
                    timeUntil: timeUntil || ""
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to add task");
                return;
            }

            setTasks((prevTasks) => [...prevTasks, data.task]);

            setTitle("");
            setSelectedList("");
            setDueDate("");
            setTimeFrom("");
            setTimeUntil("");
            setShowAddTask(false);

        } catch (error) {
            console.error("Error adding task:", error);
        }
    };

    /* -------------------------------------------------------------- */
    /* POST: Create New List                                           */
    /* -------------------------------------------------------------- */

    const createList = async (name) => {
        const exists = lists.some(
            (list) =>
                list.name.toLowerCase() === name.toLowerCase()
        );

        if (exists) {
            alert("This list already exists");
            return;
        }

        try {
            const response = await fetch(LIST_API, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to create list");
                return;
            }

            const newList = {
                id: data.list._id,
                name: data.list.name,
                box: "purple"
            };

            setLists((prevLists) => [...prevLists, newList]);
            setActiveList(newList.id);

        } catch (error) {
            console.error("Error creating list:", error);
        }
    };

    /* -------------------------------------------------------------- */
    /* Select / Unselect Task                                          */
    /* -------------------------------------------------------------- */

    const handleSelect = (id) => {
        if (selectedTasks.includes(id)) {
            setSelectedTasks((prev) =>
                prev.filter((taskId) => taskId !== id)
            );
        } else {
            setSelectedTasks((prev) => [...prev, id]);
        }
    };

    /* -------------------------------------------------------------- */
    /* DELETE: Delete Selected Tasks                                   */
    /* -------------------------------------------------------------- */

    const deleteSelected = async () => {
        if (selectedTasks.length === 0) return;

        try {
            for (const id of selectedTasks) {
                const response = await fetch(`${API}/${id}`, {
                    method: "DELETE",
                    credentials: "include"
                });

                if (!response.ok) {
                    const data = await response.json();
                    alert(data.message || "Failed to delete task");
                    return;
                }
            }

            setTasks((prevTasks) =>
                prevTasks.filter(
                    (task) => !selectedTasks.includes(task._id)
                )
            );

            setSelectedTasks([]);

        } catch (error) {
            console.error("Error deleting tasks:", error);
        }
    };

    /* -------------------------------------------------------------- */
    /* DELETE: Delete List                                             */
    /* -------------------------------------------------------------- */

    const deleteList = (id) => {
        if (isSpecialList(id)) return;

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this list?"
        );

        if (!confirmDelete) return;

        setLists((prevLists) =>
            prevLists.filter((list) => list.id !== id)
        );

        if (activeList === id) {
            setActiveList("home");
        }
    };

    /* -------------------------------------------------------------- */
    /* POST: Logout                                                    */
    /* -------------------------------------------------------------- */

    const logout = async () => {
        try {
            const response = await fetch(`${API_URL}/users/logout`, {
                method: "POST",
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Logout failed");
                return;
            }

            navigate("/login");
            window.location.reload();

        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    /* -------------------------------------------------------------- */
    /* Sidebar Counts                                                  */
    /* -------------------------------------------------------------- */

    const counts = lists.reduce((acc, list) => {
        if (list.id === "home") {
            acc[list.id] = tasks.length;
        } else if (list.id === "completed") {
            acc[list.id] = tasks.filter(
                (task) => task.isCompleted
            ).length;
        } else {
            acc[list.id] = tasks.filter(
                (task) => String(task.listId) === String(list.id)
            ).length;
        }

        return acc;
    }, {});

    /* -------------------------------------------------------------- */
    /* Visible Tasks                                                   */
    /* -------------------------------------------------------------- */

    const visibleTasks =
        activeList === "home"
            ? tasks
            : activeList === "completed"
                ? tasks.filter((task) => task.isCompleted)
                : tasks.filter(
                    (task) =>
                        String(task.listId) === String(activeList)
                );

    /* -------------------------------------------------------------- */
    /* Group Tasks By Date                                             */
    /* -------------------------------------------------------------- */

    const groupedTasks = visibleTasks.reduce((groups, task) => {
        const date = task.dueDate
        ? String(task.dueDate).slice(0, 10)
        : "No date";

        if (!groups[date]) {
            groups[date] = [];
        }

        groups[date].push(task);

        return groups;
    }, {});

    // Format YYYY-MM-DD without timezone shifting
    const formatTaskDate = (date) => {
    if (!date || date === "No date") return "No date";

    // Extract YYYY-MM-DD from MongoDB's ISO date
    const dateOnly = String(date).slice(0, 10);

    const [year, month, day] = dateOnly.split("-").map(Number);

    // Check whether the date is valid
    if (!year || !month || !day) return "No date";

    const localDate = new Date(year, month - 1, day);

    return localDate.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
};
    // Sort dates chronologically and tasks by start time
    const sortedDateGroups = Object.entries(groupedTasks)
        .sort(([dateA], [dateB]) => {
            if (dateA === "No date") return 1;
            if (dateB === "No date") return -1;

            return dateA.localeCompare(dateB);
        });

    /* -------------------------------------------------------------- */
    /* UI                                                              */
    /* -------------------------------------------------------------- */

    return (
        <div className="tm-app">

            <Sidebar
                lists={lists}
                activeList={activeList}
                counts={counts}
                onSelectList={setActiveList}
                onCreateList={createList}
                onDeleteList={deleteList}
            />

            <main className="tm-main">

                <TaskHeader
                    name={displayName}
                    selectedCount={selectedTasks.length}
                    onDelete={deleteSelected}
                    onLogout={logout}
                />

                {visibleTasks.length === 0 ? (
                    <div className="tm-empty">
                        No tasks yet. Add your first task!
                    </div>
                ) : (
                    <div className="tm-date-groups">

                        {sortedDateGroups.map(([date, dateTasks]) => {

                            // Sort tasks within each date by start time
                            const sortedTasks = [...dateTasks].sort(
                                (a, b) => {
                                    if (!a.timeFrom) return 1;
                                    if (!b.timeFrom) return -1;

                                    return a.timeFrom.localeCompare(b.timeFrom);
                                }
                            );

                            return (
                                <div
                                    className="tm-date-group"
                                    key={date}
                                >

                                    <h3 className="tm-date-heading">
                                        {formatTaskDate(date)}
                                    </h3>

                                    <ul className="tm-tasks">
                                        {sortedTasks.map((task) => (
                                            <TaskRow
                                                key={task._id}
                                                task={task}
                                                selected={selectedTasks.includes(task._id)}
                                                onSelect={handleSelect}
                                                listName={
                                                    lists.find(
                                                        (list) => String(list.id) === String(task.listId)
                                                    )?.name || (task.listId ? "" : "Home")
                                                }
                                            />
                                        ))}
                                    </ul>

                                </div>
                            );
                        })}

                    </div>
                )}

            </main>

            <FloatingBar
                open={showAddTask}
                onToggle={() =>
                    showAddTask
                        ? setShowAddTask(false)
                        : openAddTask()
                }
            />

            {showAddTask && (
                <AddTaskModal
                    title={title}
                    setTitle={setTitle}
                    lists={lists.filter(
                        (list) => !isSpecialList(list.id)
                    )}
                    selectedList={selectedList}
                    setSelectedList={setSelectedList}
                    dueDate={dueDate}
                    setDueDate={setDueDate}
                    timeFrom={timeFrom}
                    setTimeFrom={setTimeFrom}
                    timeUntil={timeUntil}
                    setTimeUntil={setTimeUntil}
                    onAdd={addTask}
                    onClose={() => setShowAddTask(false)}
                />
            )}

        </div>
    );
}

export default Todo;
