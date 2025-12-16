import { useState } from "react";

function TaskManager({ tasks }) {
  const [taskList, setTaskList] = useState(tasks);

  const toggleTask = (id) => {
    const updatedTasks = taskList.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTaskList(updatedTasks);
  };

  return (
    <div>
      <h3>Task Manager</h3>
      <ul>
        {taskList.map((task) => (
          <li
            key={task.id}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? "green" : "black",
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              style={{ marginRight: "10px" }}
            />
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
