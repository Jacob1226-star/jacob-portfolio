import SplashCursor from "../ArDacityUi/SplashCursor/SplashCursor";

export default function SplashCursorWrapper() {
  return (
    <SplashCursor
      DENSITY_DISSIPATION={3.5}
      VELOCITY_DISSIPATION={2}
      PRESSURE={0.1}
      CURL={3}
      SPLAT_RADIUS={0.2}
      SPLAT_FORCE={6000}
      COLOR_UPDATE_SPEED={10}
      SHADING
      BACK_COLOR={{ r: 0.157, g: 0.447, b: 0.243 }}
      TRANSPARENT
    />
  );
}
