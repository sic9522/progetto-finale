import { useDispatch, useSelector } from "react-redux";
import { togglePreferito } from "../store/preferitiSlice";
import { selezionaBrano } from "../store/playerSlice";
function Cuoricino({ brano }) {
  const dispatch = useDispatch();
  const preferito = useSelector((state) =>
    state.preferiti.some((p) => p.id === brano.id),
  );
  return (
    <button
      type="button"
      className="cuoricino"
      onClick={() => dispatch(togglePreferito(brano))}
      aria-pressed={preferito}
      aria-label={preferito ? "Togli dai preferiti" : "Aggiungi ai preferiti"}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={preferito ? "#1DD760" : "none"}
        stroke={preferito ? "#1DD760" : "#fff"}
        strokeWidth="2"
      >
        <path d="M12 21s-7.5-4.9-9.5-9A5.4 5.4 0 0 1 12 6.5 5.4 5.4 0 0 1 21.5 12c-2 4.1-9.5 9-9.5 9z" />
      </svg>
    </button>
  );
}
function Scheda({
  immagine,
  titolo,
  sottotitolo,
  classeImmagine = "",
  classeTesto = "",
  onSeleziona,
  children,
}) {
  const immagineScheda = (
    <img
      src={immagine}
      alt={titolo}
      className={"img-fluid d-block " + classeImmagine}
    />
  );
  return (
    <>
      <div className="position-relative">
        {onSeleziona ? (
          <button
            type="button"
            className="scheda-seleziona"
            onClick={onSeleziona}
            aria-label={"Riproduci " + titolo}
          >
            {immagineScheda}
          </button>
        ) : (
          immagineScheda
        )}
        {children}
      </div>
      <p className={"text-light fw-bold mb-0 text-truncate pt-1 " + classeTesto}>
        {titolo}
      </p>
      <small
        className={"text-light d-block text-truncate pb-3 fs-6 " + classeTesto}
      >
        {sottotitolo || " "}
      </small>
    </>
  );
}
export function CopertinaBrano({ elemento }) {
  const dispatch = useDispatch();
  return (
    <Scheda
      immagine={elemento.album.cover_medium}
      titolo={elemento.title}
      sottotitolo={elemento.artist.name}
      onSeleziona={() => dispatch(selezionaBrano(elemento))}
    >
      <Cuoricino brano={elemento} />
    </Scheda>
  );
}
export function CopertinaArtista({ elemento }) {
  return (
    <Scheda
      immagine={elemento.picture_medium}
      titolo={elemento.name}
      classeImmagine="rounded-circle"
      classeTesto="text-center"
    />
  );
}
export function CopertinaAlbum({ elemento }) {
  return (
    <Scheda
      immagine={elemento.cover_medium}
      titolo={elemento.title}
      sottotitolo={elemento.artist.name}
    />
  );
}
