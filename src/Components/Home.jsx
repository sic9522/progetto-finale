import { useDeezer } from "../hooks";
import Sezione from "./Sezione";
import Sfondo from "./Sfondo";
const SEZIONI = [
  {
    titolo: "Musica Italiana",
    url: "/api/deezer/playlist/6911975164/tracks?limit=12",
  },
  { titolo: "Musica Pop", url: "/api/deezer/chart/132/tracks?limit=12" },
  { titolo: "Musica Rock", url: "/api/deezer/chart/152/tracks?limit=12" },
  { titolo: "Musica Jazz", url: "/api/deezer/chart/129/tracks?limit=12" },
];
function SezioneRemota({ titolo, url }) {
  const { dati, errore, caricamento } = useDeezer(url);
  return (
    <Sezione
      titolo={titolo}
      elementi={dati}
      errore={errore}
      caricamento={caricamento}
    />
  );
}
function Home() {
  return (
    <Sfondo>
      {SEZIONI.map((sezione) => (
        <SezioneRemota
          key={sezione.titolo}
          titolo={sezione.titolo}
          url={sezione.url}
        />
      ))}
    </Sfondo>
  );
}
export default Home;
