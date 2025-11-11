import { configureStore } from "@reduxjs/toolkit";
import calculateReducer from "./Calculator"

const store=configureStore({
    reducer:{
      calculator:calculateReducer
    }
})
export default store