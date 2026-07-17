import { Link } from "react-router-dom";
function Logo() {
  return (
    <Link
      to="/"
      className="d-flex text-center align-items-center text-decoration-none"
      aria-label="Torna alla home"
    >
      <img src="/Logo.png" alt="Logo spotify" className="logo" />
      <h1 className="m-0 fw-bold">Spotify</h1>
    </Link>
  );
}
export default Logo;
