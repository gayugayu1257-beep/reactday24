import { configureStore } from "@reduxjs/toolkit";

/*
  Day 24 – Error Boundaries
  Redux mandatory illa.
  Future days (users / posts / quotes) add panna easy-ah irukka
  empty store create pannirukom.
*/

export const store = configureStore({
  reducer: {
    // later add reducers here
    // users: usersReducer,
    // posts: postsReducer,
  },
});

export default store;
