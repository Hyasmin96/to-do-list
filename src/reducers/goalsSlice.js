import { createSlice } from "@reduxjs/toolkit";

export const goalSlice = createSlice({
    name: 'goal',
    initialState: {
        value: []
    },
    reducers: {

        setGoals: (state, action) => {
            state.value = action.payload;
        },

        addGoal: (state, action) => {
            state.value.push(action.payload);
        },

        removeGoal: (state, action) => {
            state.value = state.value.filter(
                (goal) => goal.id !== action.payload
            );
        }

    }
});

export const { setGoals, addGoal, removeGoal } = goalSlice.actions;

export default goalSlice.reducer;