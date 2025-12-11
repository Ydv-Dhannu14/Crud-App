// import { useSelector, useDispatch } from "react-redux";
// import { removeTodo } from "./todoSlice";

import { useSelector } from "react-redux";
import { removeTodo } from "./todoSlice";
const DisplayTodo = () => {
  let todos = useSelector((state) => state.myTodo);
  console.log(todos);

  const dispatch = useDispatch();

  return (
    <div>
      {todos.length === 0 ? (
        <p>No Todos available</p>
      ) : (
        todos.map((ele) => {
          return (
            <div key={ele.id}>
              <h4>{ele.text}</h4>
              <button onClick={() => dispatch(removeTodo(ele.id))}>
                remove
              </button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default DisplayTodo;
