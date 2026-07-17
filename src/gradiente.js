export const gradientUrl =
  "https://shadergradient.co/customize?animate=on&axesHelper=on&brightness=1.1&cAzimuthAngle=180&cDistance=4.4&cPolarAngle=115&cameraZoom=1&color1=%235606ff&color2=%2300fe0d&color3=%23000000&destination=onCanvas&embedMode=off&envPreset=city&format=gif&fov=45&frameRate=10&gizmoHelper=hide&grain=off&lightType=3d&pixelDensity=1.1&positionX=-0.5&positionY=0.1&positionZ=0&range=disabled&rangeEnd=40&rangeStart=0&reflection=0.1&rotationX=0&rotationY=0&rotationZ=235&shader=defaults&type=plane&uAmplitude=0&uDensity=7&uFrequency=5.5&uSpeed=0.7&uStrength=1.1&uTime=0.2&wireframe=false"
const params = new URL(gradientUrl).searchParams
export const colori = {
    uno: params.get("color1"),
    due: params.get("color2"),
    tre: params.get("color3"),
}
const angolo = params.get("rotationZ") ?? "0"
export const gradienteCss =
    "linear-gradient(" + angolo + "deg, " +
    colori.uno + " 0%, " +
    colori.due + " 40%, " +
    colori.tre + " 85%)"
