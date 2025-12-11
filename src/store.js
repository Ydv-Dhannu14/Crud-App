// import { configureStore } from "@reduxjs/toolkit";
// import { counterSlice } from "./counterSlice";
// import { todoSlice } from "./todoSlice";

import {configureStore} from "@reduxjs/toolkit";
import { counterSlice } from "./counterSlice";
import { todoSlice } from "./todoSlice";

//! STEP 1 : CREATE A STORE
export const myReduxStore = configureStore({
  reducer: {
    myCounter: counterSlice.reducer,
    myTodo : todoSlice.reducer
  },
});