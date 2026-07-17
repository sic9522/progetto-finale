import { colori } from "../gradiente";
function Spinner({ dimensione = 56 }) {
  return (
    <div
      className="spinner-mix"
      style={{
        "--dim": dimensione + "px",
        "--c1": colori.uno,
        "--c2": colori.due,
        "--c3": colori.tre,
      }}
      role="status"
    >
      <span className="spinner-blob b1" />
      <span className="spinner-blob b2" />
      <span className="spinner-blob b3" />
      <span className="visually-hidden">Caricamento in corso</span>
    </div>
  );
}
export default Spinner;
