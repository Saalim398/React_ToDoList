import React, { useState } from "react";
function ToDoList() {
  const [tasks, setTasks] = useState(["Eat breakfast", "take shower"]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }
  function addTask() {
    if (newTask.trim()!== "") {
      
      setTasks(t => [...tasks, newTask]);
      setNewTask("");
    }
  }
  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
    const var1 = null;
  }
  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }
  function moveTaskDown(index) {
    if (index < tasks.length-1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
      setTasks(updatedTasks);
    }
  }
  return (
    <div className="todolist">
      <h1>To-do-List</h1>
      <div>
        <input
          type="text"
          placeholder="Enter a Task..."
          value={newTask}
          onChange={handleInputChange}
        />
        <button className="addBtn" onClick={addTask}>
          Add
        </button>
      </div>
      <ol>
        {tasks.map((task, index) =>
          <li key={index}>
            <span className="text">{task}</span>
            <button className="deletebtn" onClick={()=>deleteTask(index)}>Delete</button>
            <button className="movebtn" onClick={()=>moveTaskUp(index)}>⬆️</button>
            <button className="movebtn" onClick={()=>moveTaskDown(index)}>⬇️</button>
          </li>
        )}
      </ol>
    </div>
  );
}
export default ToDoList;
