import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { text: task, completed: false }]);
      setTask("");
    }
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📝 My To-Do List</h1>
      <div style={styles.inputContainer}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a new task..."
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addBtn}>
          Add
        </button>
      </div>
      <ul style={styles.list}>
        {tasks.length === 0 && (
          <p style={{ color: "#777" }}>No tasks yet. Add one!</p>
        )}
        {tasks.map((t, i) => (
          <li key={i} style={styles.listItem}>
            <span
              style={{
                textDecoration: t.completed ? "line-through" : "none",
                color: t.completed ? "#999" : "#000",
              }}
            >
              {t.text}
            </span>
            <div>
              <button
                onClick={() => toggleComplete(i)}
                style={{ ...styles.actionBtn, color: "green" }}
              >
                ✓
              </button>
              <button
                onClick={() => deleteTask(i)}
                style={{ ...styles.actionBtn, color: "red" }}
              >
                ✗
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  title: {
    color: "#007bff",
  },
  inputContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  addBtn: {
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  list: {
    listStyleType: "none",
    padding: 0,
  },
  listItem: {
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "5px",
    padding: "10px",
    margin: "10px auto",
    width: "300px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionBtn: {
    background: "none",
    border: "none",
    fontSize: "16px",
    cursor: "pointer",
    marginLeft: "5px",
  },
};

export default App;
