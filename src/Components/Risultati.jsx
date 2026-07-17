import { useSearchParams } from "react-router-dom";
import { useDeezer } from "../hooks";
import Sezione from "./Sezione";
import Sfondo from "./Sfondo";
import {
  CopertinaBrano,
  CopertinaArtista,
  CopertinaAlbum,
} from "./Copertina";
function endpoint(tipo, ricerca) {
  if (!ricerca) return null;
  return (
    "/api/deezer/search/" + tipo + "?q=" + encodeURIComponent(ricerca) + "&limit=12"
  );
}
function Risultati() {
  const [params] = useSearchParams();
  const ricerca = params.get("q") ?? "";
  const brani = useDeezer(endpoint("track", ricerca));
  const artisti = useDeezer(endpoint("artist", ricerca));
  const album = useDeezer(endpoint("album", ricerca));
  if (!ricerca) {
    return (
      <Sfondo>
        <h1 className="text-light fw-bold py-3 px-3">Nessuna ricerca</h1>
      </Sfondo>
    );
  }
  const finito = !brani.caricamento && !artisti.caricamento && !album.caricamento;
  const vuoto =
    finito &&
    brani.dati.length === 0 &&
    artisti.dati.length === 0 &&
    album.dati.length === 0;
  const visibile = (r) => r.caricamento || r.dati.length > 0;
  return (
    <Sfondo>
      <h1 className="text-light fw-bold pt-3">Risultati per: {ricerca}</h1>
      {vuoto && !brani.errore && (
        <p className="text-light">Nessun risultato trovato.</p>
      )}
      {visibile(brani) && (
        <Sezione
          titolo="Brani"
          elementi={brani.dati}
          errore={brani.errore}
          caricamento={brani.caricamento}
          Scheda={CopertinaBrano}
        />
      )}
      {visibile(artisti) && (
        <Sezione
          titolo="Artisti"
          elementi={artisti.dati}
          errore={artisti.errore}
          caricamento={artisti.caricamento}
          Scheda={CopertinaArtista}
        />
      )}
      {visibile(album) && (
        <Sezione
          titolo="Album"
          elementi={album.dati}
          errore={album.errore}
          caricamento={album.caricamento}
          Scheda={CopertinaAlbum}
        />
      )}
    </Sfondo>
  );
}
export default Risultati;
