function TaskList() {
  const tasks = ["Aprender React", "Practicar JSX", "Ver las clases grabadas", "Crear un proyecto"];

  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>{task}</li>
      ))}
    </ul>
  );
}

export default TaskList;
