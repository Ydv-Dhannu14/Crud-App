// import { createSlice ,nanoid } from "@reduxjs/toolkit";

import {createSlice , nanoid} from "@reduxjs/toolkit";

export const todoSlice = createSlice({
  name: "todo",
  initialState: [{ id: 1, text: "Hello Redux" }],
  reducers: {
    addTodo: (state, action) => {
      console.log(action);
      let newTodo = {
        id : nanoid(),
        text : action.payload
      }
      state.push(newTodo)
    },
    removeTodo: (state, action) => {
      let filteredTodo = state.filter((ele)=>{
        return ele.id !== action.payload
      })
      return filteredTodo
    },
  },
});

export let { addTodo, removeTodo } = todoSlice.actions;
