export function essenziale(brano) {
    return {
        id: brano.id,
        title: brano.title,
        artista: brano.artist.name,
        copertina: brano.album.cover_small,
        copertinaGrande: brano.album.cover_medium,
        anteprima: brano.preview || null,
    }
}
