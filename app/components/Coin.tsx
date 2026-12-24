// The 3D "?" coin, built from stacked CSS layers. Size it with font-size (1em =
// diameter) and recolour it with the --coin-* variables.
const EDGE_LAYERS = 22;
const DEPTH = 0.2; // thickness relative to diameter

const Face = ({ back = false }: { back?: boolean }) => (
  <div className="coin-face" style={{ transform: `translateZ(${((back ? -1 : 1) * DEPTH) / 2}em)${back ? " rotateY(180deg)" : ""}` }}>
    {/* Raised "?": stacked copies give it real height off the face. */}
    {[0, 1, 2, 3, 4].map((i) => (
      <span key={i} className={i === 4 ? "top" : ""} style={{ transform: `translateZ(${0.012 + i * 0.012}em)` }}>?</span>
    ))}
  </div>
);

export default function Coin() {
  return (
    <div className="coin3d">
      <div className="coin3d-spin">
        {Array.from({ length: EDGE_LAYERS }, (_, i) => (
          <div key={i} className="coin-edge" style={{ transform: `translateZ(${((0.5 - i / (EDGE_LAYERS - 1)) * DEPTH * 0.98).toFixed(4)}em)` }} />
        ))}
        <Face />
        <Face back />
      </div>
    </div>
  );
}
