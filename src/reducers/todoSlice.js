import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
    name: 'todos',
    initialState: {
        value: []
    },
    reducers: {

        setTodos: (state, action) => {
            state.value = action.payload;
        },

        addTodo: (state, action) => {
            state.value.push(action.payload);
        },

        removeTodo: (state, action) => {
            state.value = state.value.filter(
                (todo) => todo.id !== action.payload
            );
        }

    }
});

export const { setTodos, addTodo, removeTodo } = todoSlice.actions;

export default todoSlice.reducer;