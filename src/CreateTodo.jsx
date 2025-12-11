// import { useState } from "react";
// import { addTodo } from "./todoSlice";
// import { useDispatch } from "react-redux";

import { useState } from "react";
import { addTodo } from "./todoSlice";
import { useDispatch } from "react-redux";

const CreateTodo = () => {
  const [todo, setTodo] = useState("");

  const dispatch = useDispatch()

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(addTodo(todo))
    setTodo("")
  }

  return (
    <div className="bg-amber-300 p-10">
      <form onSubmit={handleSubmit}>
        <h2 className="text-3xl font-semibold">Todo App</h2>
        <input
        className="bg-white outline-0 p-2 rounded shadow-xl"
          type="text"
          placeholder="Enter todo.."
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button className="bg-black text-white font-semibold p-2 rounded ms-5">Create</button>
      </form>
    </div>
  );
};

export default CreateTodo;
