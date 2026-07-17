import { createSlice } from "@reduxjs/toolkit"
import { essenziale } from "./brano"
const preferitiSlice = createSlice({
    name: "preferiti",
    initialState: [],
    reducers: {
        togglePreferito (state, action) {
            const brano = action.payload
            const i = state.findIndex((p) => p.id === brano.id)
            if (i === -1) {
                state.push(essenziale(brano))
            } else {
                state.splice(i, 1)
            }
        },
        rimuoviPreferito (state, action) {
            return state.filter((p) => p.id !== action.payload)
        },
    },
})
export const { togglePreferito, rimuoviPreferito } = preferitiSlice.actions
export default preferitiSlice.reducer
