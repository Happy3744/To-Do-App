import { useState } from "react";

function Form(props) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setName(e.target.value);

    // убираем ошибку при вводе
    if (error) {
      setError("");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName === "") {
      setError("Нельзя оставить поле пустым");
      return;
    }

    props.addTask(trimmedName);
    setName("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="label-wrapper">
        <label htmlFor="new-todo-input" className="label__lg">
          What needs to be done?
        </label>
      </h2>

      <input
        type="text"
        id="new-todo-input"
        className="input input__lg"
        name="text"
        autoComplete="off"
        value={name}
        onChange={handleChange}
      />

      {/* сообщение об ошибке */}
      {error && <p className="error">{error}</p>}

      <button type="submit" className="btn btn__primary btn__lg">
        Add
      </button>
    </form>
  );
}

export default Form;