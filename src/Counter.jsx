// import { useSelector, useDispatch } from "react-redux";
// import { increment,decrement,reset } from "./counterSlice";

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./counterSlice";
const Counter = () => {
  //! USED TO ACCESS REDUX INITIAL STATE
  let count = useSelector((state) => state.myCounter);
  let dispatch = useDispatch()

  return (
    <div>
      <h1>Counter : {count}</h1>
      <button onClick={()=> dispatch( increment(10) )}>Increment</button>
      <button onClick={()=> dispatch( decrement() )}>Decrement</button>
      <button onClick={()=> dispatch( reset() )}>Reset</button>
    </div>
  );
};

export default Counter;
