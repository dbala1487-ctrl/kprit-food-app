import { configureStore } from "@reduxjs/toolkit";
// import configurestore to create the redux store
import cartReducers from "./CartSlice"
// import cartreducers from cartslice
const store = configureStore({
    // create the redux store
    reducer: {
       // add reducers to manage application data
        cart: cartReducers
        // manage cart related data
    }
});

export default store;
// export the store so it can be used in other files