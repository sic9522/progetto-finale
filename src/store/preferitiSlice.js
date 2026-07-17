import { createSlice } from "@reduxjs/toolkit"
function essenziale (brano) {
    return {
        id: brano.id,
        title: brano.title,
        artista: brano.artist.name,
        copertina: brano.album.cover_small,
    }
}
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
