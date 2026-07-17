import { useEffect, useState } from "react";
import { LiquidMetal } from "@paper-design/shaders-react";

function useTextImage({ text, fontSize, fontWeight, fontFamily, padding }) {
  const [image, setImage] = useState(null);

  useEffect(() => {
    let annullato = false;

    (async () => {
      if (document.fonts?.ready) await document.fonts.ready;

      const font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      const misura = document.createElement("canvas").getContext("2d");
      misura.font = font;
      const m = misura.measureText(text);

      const bordo = fontSize * padding;
      const ascent = m.actualBoundingBoxAscent;
      const larghezza = Math.ceil(m.width + bordo * 2);
      const altezza = Math.ceil(ascent + m.actualBoundingBoxDescent + bordo * 2);

      const canvas = document.createElement("canvas");
      canvas.width = larghezza;
      canvas.height = altezza;
      const ctx = canvas.getContext("2d");
      ctx.font = font;
      ctx.fillStyle = "#ffffff";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(text, bordo, bordo + ascent);

      const img = new Image();
      img.src = canvas.toDataURL();
      await img.decode();
      if (!annullato) setImage(img);
    })();

    return () => {
      annullato = true;
    };
  }, [text, fontSize, fontWeight, fontFamily, padding]);

  return image;
}

function LiquidText({
  text,
  height = 40,
  maxWidth = null,
  fontSize = 160,
  fontWeight = 700,
  fontFamily = "system-ui, sans-serif",
  padding = 0.12,
  colorTint = "#1DD760",
  ...shaderProps
}) {
  const image = useTextImage({ text, fontSize, fontWeight, fontFamily, padding });

  if (!image) {
    return (
      <span style={{ fontSize: height, fontWeight, fontFamily, color: colorTint }}>
        {text}
      </span>
    );
  }

  const proporzione = image.width / image.height;

  let larghezza = Math.round(height * proporzione);
  let altezza = height;
  if (maxWidth && larghezza > maxWidth) {
    larghezza = Math.round(maxWidth);
    altezza = Math.round(maxWidth / proporzione);
  }

  const bordoReso = fontSize * padding * (altezza / image.height);

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span
        aria-hidden="true"
        style={{
          display: "block",
          width: larghezza,
          height: altezza,
          marginLeft: -bordoReso,
          marginRight: -bordoReso,
          flexShrink: 0,
        }}
      >
        <LiquidMetal
          image={image}
          width={larghezza}
          height={altezza}
          fit="contain"
          colorBack="#00000000"
          colorTint={colorTint}
          shape="none"
          speed={1}
          scale={1}
          {...shaderProps}
        />
      </span>
    </>
  );
}

export default LiquidText;
