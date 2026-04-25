import { createSlice } from "@reduxjs/toolkit";

export const goalSlice = createSlice({
    name: 'goal',
    initialState: {
        value: [{
            name: 'Completar todos los cursos del TDS',
            description: 'Ganar todos los cursos',
            dueDate: '2026-12-31'
        }]
    },
    reducers:{
        addGoal: (state, action)=>{
            state.value.push(action.payload)
        },
        removeGoal: (state, action)=>{
            state.value = state.value.filter(
                (todo, index) => index !== action.payload
            )
        }
    }
})

export const { addGoal, removeGoal }= goalSlice.actions;

export default goalSlice.reducer;