import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LiquidMetal } from "@paper-design/shaders-react";
import LiquidText from "./LiquidText";

const SFERA = 50;
const STACCO = 5;

function Logo() {
  const linkRef = useRef(null);
  const [spazioTesto, setSpazioTesto] = useState(null);

  useEffect(() => {
    const contenitore = linkRef.current?.parentElement;
    if (!contenitore) return;

    const osservatore = new ResizeObserver(() => {
      const disponibile = contenitore.clientWidth - SFERA - STACCO;
      setSpazioTesto(Math.max(60, disponibile));
    });
    osservatore.observe(contenitore);
    return () => osservatore.disconnect();
  }, []);

  return (
    <Link
      ref={linkRef}
      to="/"
      className="d-flex text-center align-items-center text-decoration-none"
      aria-label="Torna alla home"
    >
      <span className="logo" aria-hidden="true">
        <LiquidMetal
          image="/Logo.png"
          width={SFERA}
          height={SFERA}
          fit="contain"
          colorBack="#726c6c00"
          colorTint="#1DD760"
          shape="none"
          repetition={2}
          softness={0}
          shiftRed={0.8}
          shiftBlue={5}
          distortion={0.07}
          contour={0.4}
          angle={70}
          speed={1.5}
          scale={0.9}
        />
      </span>
      <h1 className="m-0 fw-bold d-flex align-items-center mt-2">
        <LiquidText text="Spotify" height={42} maxWidth={spazioTesto} fontWeight={700} />
      </h1>
    </Link>
  );
}
export default Logo;
