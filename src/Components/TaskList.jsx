function TaskList({ tasks }) {
  return (
    <div>
      <h3>Task List:</h3>
      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? "green" : "black",
            }}
          >
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
