import { createSlice } from "@reduxjs/toolkit"
import { essenziale } from "./brano"
const playerSlice = createSlice({
    name: "player",
    initialState: { brano: null },
    reducers: {
        selezionaBrano (state, action) {
            state.brano = essenziale(action.payload)
        },
        chiudiPlayer (state) {
            state.brano = null
        },
    },
})
export const { selezionaBrano, chiudiPlayer } = playerSlice.actions
export default playerSlice.reducer
