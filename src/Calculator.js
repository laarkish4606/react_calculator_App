import { createSlice} from "@reduxjs/toolkit";

const Calculator=createSlice({
    name:"calculator",
    initialState:{
        buttons:[],  
        currentCalculator:"",
        result:null,
       
    },
    reducers:{
        setCurrentCalculator:(state,action)=>{
            state.currentCalculator +=action.payload
        //    state.currentCalculator=Number(action.payload)
        },
          calculateResult: (state) => {
        try{
            state.result=eval(state.currentCalculator)
        }
        catch{
            state.result="error"
        }
      },
       reset: (state)=>
            {
          state.currentCalculator=""
           state.result=null
        }
    },

       
       
    }

)
export default Calculator.reducer
export const{setCurrentCalculator,calculateResult,reset}=Calculator.actions

