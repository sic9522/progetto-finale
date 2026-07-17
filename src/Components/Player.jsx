import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { chiudiPlayer } from "../store/playerSlice";

function Icona({ children }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  );
}
function Barra({ brano }) {
  const dispatch = useDispatch();
  const audioRef = useRef(null);
  const disponibile = Boolean(brano.anteprima);
  const [inRiproduzione, setInRiproduzione] = useState(disponibile);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (inRiproduzione) {
      audio.play().catch(() => setInRiproduzione(false));
    } else {
      audio.pause();
    }
  }, [inRiproduzione]);

  return (
    <div className="player d-flex align-items-center gap-3 ps-2 pe-3 py-2">
      {disponibile && (
        <audio
          ref={audioRef}
          src={brano.anteprima}
          onEnded={() => setInRiproduzione(false)}
        />
      )}

      <img
        src={brano.copertinaGrande || brano.copertina}
        alt=""
        className={"player-copertina" + (inRiproduzione ? " gira" : "")}
      />

      <div className="flex-grow-1 overflow-hidden">
        <p className="text-light fw-bold mb-0 text-truncate fs-6">{brano.title}</p>
        <small className="text-secondary d-block text-truncate">
          {disponibile ? brano.artista : brano.artista + " · anteprima non disponibile"}
        </small>
      </div>

      <div className="d-flex align-items-center gap-1 flex-shrink-0">
        <button type="button" className="player-comando" aria-label="Brano precedente">
          <Icona>
            <path d="M6 5h2v14H6zm3 7 9-7v14z" />
          </Icona>
        </button>

        <button
          type="button"
          className="player-comando player-play"
          onClick={() => setInRiproduzione((v) => !v)}
          disabled={!disponibile}
          aria-pressed={inRiproduzione}
          aria-label={inRiproduzione ? "Metti in pausa" : "Riproduci"}
        >
          <Icona>
            {inRiproduzione ? (
              <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
            ) : (
              <path d="M8 5v14l11-7z" />
            )}
          </Icona>
        </button>

        <button type="button" className="player-comando" aria-label="Brano successivo">
          <Icona>
            <path d="M16 5h2v14h-2zm-2 7L5 5v14z" />
          </Icona>
        </button>

        <button
          type="button"
          className="player-comando"
          onClick={() => dispatch(chiudiPlayer())}
          aria-label="Chiudi il player"
        >
          <Icona>
            <path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7l1.4-1.4 6.3 6.3 6.3-6.3z" />
          </Icona>
        </button>
      </div>
    </div>
  );
}

function Player() {
  const brano = useSelector((state) => state.player.brano);
  if (!brano) return null;
  return <Barra key={brano.id} brano={brano} />;
}

export default Player;
