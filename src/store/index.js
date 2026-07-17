import { configureStore } from "@reduxjs/toolkit"
import preferitiReducer from "./preferitiSlice"
export const store = configureStore({
    reducer: {
        preferiti: preferitiReducer,
    },
})
