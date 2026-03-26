import { useState } from "react";
import Navbar from "./Navbar";

function TodoList() {
  const [task, setTask] = useState("");         
  const [tasks, setTasks] = useState([]);       

  const addTask = () => {
    if (task.trim() === "") return;             
    setTasks([...tasks, task]);                 
    setTask("");                                
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">

    <Navbar />




      <h1>Todo List</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            {t} <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;