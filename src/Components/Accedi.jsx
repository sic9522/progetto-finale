import { colori } from "../gradiente";
function Accedi () {
    return (
        <div className="px-3 pb-3 w-100">
            <button
                type="button"
                className="accedi w-100"
                style={{ "--c1": colori.uno, "--c2": colori.due, "--c3": colori.tre }}
            >
                Accedi
            </button>
        </div>
    )
}
export default Accedi
