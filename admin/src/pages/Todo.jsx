
import { useState, useEffect } from "react";

function App() {

    const [title, setTitle] = useState("");
    const [tasks, setTasks] = useState([]);
    const [showTasks, setShowTasks] = useState(false);
    const [selectedTasks, setSelectedTasks] = useState([]);

    const API = "http://localhost:5000/api/tasks";

    // GET: Fetch all tasks
    const fetchTasks = async () => {
        const response = await fetch(API);
        const data = await response.json();

        setTasks(data.tasks);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // POST: Add a new task
    const addTask = async () => {

        if (!title.trim()) return;

        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title
            })
        });

        const data = await response.json();

        if (response.ok) {
            setTasks((prevTasks) => [
                ...prevTasks,
                data.task
            ]);

            setTitle("");
        }
    };

    // Display tasks
    const displayTasks = () => {
        setShowTasks(true);
        fetchTasks();
    };

    // Select or unselect a task
    const handleSelect = (id) => {

        if (selectedTasks.includes(id)) {

            setSelectedTasks((prev) =>
                prev.filter((taskId) => taskId !== id)
            );

        } else {

            setSelectedTasks((prev) => [
                ...prev,
                id
            ]);
        }
    };

    // DELETE: Delete selected tasks
    const deleteSelected = async () => {

        for (const id of selectedTasks) {

            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                alert("Failed to delete task: " + id);
                return;
            }
        }

        setTasks((prevTasks) =>
            prevTasks.filter(
                (task) => !selectedTasks.includes(task._id)
            )
        );

        setSelectedTasks([]);
    };

    return (
        <div style={{
            width: "400px",
            margin: "50px auto",
            padding: "20px",
            border: "1px solid gray",
            borderRadius: "10px",
            textAlign: "center"
        }}>

            <h1>My Todo List</h1>

            {/* Input section */}
            <input
                type="text"
                placeholder="Enter task"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button onClick={addTask}>
                Add
            </button>

            <br /><br />

            {/* Display button */}
            {/* Task display box */}
        <div style={{
             marginTop: "20px",
             padding: "15px",
             border: "1px solid black",
             borderRadius: "8px",
             minHeight: "80px"
        }}>

          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
             <p>No tasks available</p>
        ) : (

         tasks.map((task) => (

               <div key={task._id}>

                   <input
                       type="checkbox"
                       checked={selectedTasks.includes(task._id)}
                        onChange={() => handleSelect(task._id)}
                 />

                  <span>{task.title}</span>

              </div>
           ))
      )}

      <br />

      <button
        onClick={deleteSelected}
        disabled={selectedTasks.length === 0}
      >
        Delete Selected
     </button>

    </div>


        </div>
    );
}

export default App;