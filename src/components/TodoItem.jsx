import React, { useState } from "react";
import TodoForm from "./TodoForm";

function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (newText) => {
    onUpdate(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <div style={{ margin: "5px 0" }}>
      {isEditing ? (
        <TodoForm edit={todo} onSubmit={handleUpdate} />
      ) : (
        <>
          <span>{todo.text}</span>
          <button onClick={() => setIsEditing(true)}>✏️ Edit</button>
          <button onClick={() => onDelete(todo.id)}>🗑 Delete</button>
        </>
      )}
    </div>
  );
}

export default TodoItem;
