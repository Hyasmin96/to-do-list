import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
    name: 'todos',
    initialState: {
        value: [{
            name: 'realizar actividad 1',
            description: 'Instalar paquetes de librerias para tarea 1',
            dueDate: '2026-05-20'
        }]
    },
    reducers:{
        addTodo: (state, action)=>{
            state.value.push(action.payload)
        },
        removeTodo: (state, action)=>{
            state.value = state.value.filter(
                (todo, index) => index !== action.payload
            )
        }
    }
})

export const { addTodo, removeTodo } = todoSlice.actions;

export default todoSlice.reducer;