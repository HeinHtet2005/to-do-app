import ToDo from "./ToDo";

export default function ToDoList({ todos,deleteToDobyID ,updateToDo}) {
  return (
    <ul className="todo-list">
      {todos &&
        todos.map((todo) => (
          <ToDo todo={todo}  key={todo.id} deleteToDobyID={deleteToDobyID} updateToDo={updateToDo} />
        ))}
    </ul>
  );
}
