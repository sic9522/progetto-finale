import { configureStore } from "@reduxjs/toolkit"
import preferitiReducer from "./preferitiSlice"
import playerReducer from "./playerSlice"
export const store = configureStore({
    reducer: {
        preferiti: preferitiReducer,
        player: playerReducer,
    },
})
