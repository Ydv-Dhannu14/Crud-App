// import { createSlice } from "@reduxjs/toolkit";

import {createSlice} from "@reduxjs/toolkit";

//! STEP 2 : CREATE A SLICE / FEATURES
export const counterSlice = createSlice({
  name: "counter",
  initialState: 1,
  reducers: {
    increment: (state, action) => {
      console.log(state , action);// {type: 'counter/increment', payload: 10}
      return state + 1;
    },
    decrement: (state, action) => {
      return state - 1;
    },
    reset: (state, action) => {
      return 0;
    },
  },
});

export let {increment ,decrement ,reset} = counterSlice.actions