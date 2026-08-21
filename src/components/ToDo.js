import { useState } from "react";

export default function ToDo({ todo, deleteToDobyID, updateToDo,  }) {
  const [isEdit, setIsEdit] = useState(false);
  const [updateTitle, setUpdateTitle] = useState(todo.title);




  const handleSubmit = (e) => {
    e.preventDefault();

    let updateToDoObj = {
      id: todo.id,
      title: updateTitle,
      completed: todo.completed,
    };
    updateToDo(updateToDoObj);
    setIsEdit(false);
  };

  const handleCheck = ()=>{

    let updateToDoObj = {
      id: todo.id,
      title: updateTitle,
      completed: !todo.completed,
    };
    updateToDo(updateToDoObj);
  }

  return (
    <li className="todo-item-container">
      <div className="todo-item">

          <input
            type="checkbox"
            checked={todo.completed}
        
            onChange={handleCheck}
          />

        {!isEdit && (
          <span
            onDoubleClick={() => setIsEdit(true)}
            className={`todo-item-label  ${todo.completed ? "line-through" : " "}`}
          >
            {todo.title}
          </span>
        )}

        {isEdit && (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="todo-item-input"
              value={updateTitle}
              onChange={(e) => setUpdateTitle(e.target.value)}
            />
          </form>
        )}
      </div>
      <button className="x-button" onClick={() => deleteToDobyID(todo.id)}>
        <svg
          className="x-button-icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </li>
  );
}
