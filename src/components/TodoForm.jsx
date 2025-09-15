import React, { useState, useEffect } from "react";

function TodoForm({ onSubmit, edit }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (edit) setValue(edit.text);
  }, [edit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder={edit ? "Update todo..." : "Add new todo..."}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">{edit ? "Update" : "Add"}</button>
    </form>
  );
}

export default TodoForm;
