import { Accordion } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { rimuoviPreferito } from "../store/preferitiSlice";
function Preferiti() {
  const preferiti = useSelector((state) => state.preferiti);
  const dispatch = useDispatch();
  return (
    <Accordion className="px-3" data-bs-theme="dark" defaultActiveKey="0">
      <Accordion.Item eventKey="0">
        <Accordion.Header>Preferiti ({preferiti.length})</Accordion.Header>
        <Accordion.Body className="p-2">
          {preferiti.length === 0 ? (
            <small className="text-secondary">
              Nessun preferito. Usa il cuoricino sulle copertine.
            </small>
          ) : (
            preferiti.map((brano) => (
              <div
                key={brano.id}
                className="d-flex align-items-center gap-2 mb-2"
              >
                <img src={brano.copertina} alt="" width="40" height="40" />
                <div className="flex-grow-1 overflow-hidden">
                  <p className="text-light mb-0 text-truncate fs-6">
                    {brano.title}
                  </p>
                  <small className="text-secondary d-block text-truncate">
                    {brano.artista}
                  </small>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-link text-secondary p-0"
                  onClick={() => dispatch(rimuoviPreferito(brano.id))}
                  aria-label={"Togli " + brano.title + " dai preferiti"}
                >
                  &times;
                </button>
              </div>
            ))
          )}
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  );
}
export default Preferiti;
