import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0
};

export const conterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
     incrementByValue: (state, action) => {
      state.value *= action.payload.value
    },
  },
});

export const {increment, decrement, incrementByValue} = conterSlice.actions
export default conterSlice.reducer