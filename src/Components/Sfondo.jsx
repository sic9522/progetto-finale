import { Container } from "react-bootstrap";
import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";
import { gradientUrl, colori, gradienteCss } from "../gradiente";
function Sfondo({ children }) {
  return (
    <div
      className="position-relative min-vh-100 m-0 p-0"
      style={{
        backgroundColor: colori.tre,
        backgroundImage: gradienteCss,
        "--c1": colori.uno,
        "--c2": colori.due,
        "--c3": colori.tre,
      }}
    >
      <ShaderGradientCanvas
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
        pixelDensity={1}
        fov={45}
      >
        <ShaderGradient control="query" urlString={gradientUrl} />
      </ShaderGradientCanvas>
      <Container className="position-relative" style={{ zIndex: 1 }}>
        {children}
      </Container>
    </div>
  );
}
export default Sfondo;
