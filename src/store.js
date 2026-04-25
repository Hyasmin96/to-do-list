import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './reducers/todoSlice';
import goalReducer from './reducers/goalsSlice';
import menuReducer from './reducers/menuSlice';

export default configureStore({
  reducer: {
    todos: todoReducer,
    goal: goalReducer,
    menu: menuReducer
  },
});