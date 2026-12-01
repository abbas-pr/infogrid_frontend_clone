
import image from "./assets/3d_8_1.png";
/**
 * Stylised 3D "8" drawn in SVG (stacked extrusion layers + metallic front face).
 *
 * Want a real 3D render instead? Save a transparent PNG at
 * public/images/8-3d.png and replace the <svg> below with:
 *   <img src="/images/8-3d.png" alt="" className="h-full w-full object-contain" />
 */
const DEPTH = 16;

function Rings({ stroke, strokeWidth = 1 }) {
  return (
    <>
      <circle cx="205" cy="140" r="72" fill="none" stroke={stroke} strokeWidth={50 * strokeWidth} />
      <circle cx="200" cy="345" r="98" fill="none" stroke={stroke} strokeWidth={62 * strokeWidth} />
    </>
  );
}

export default function Logo3D({ className = "" }) {
  return (
        <div className="min-h-screen flex items-center justify-center animate-floaty">
      <img
        src={image}
        alt="3D Eight Logo"
        className="w-20% h-auto object-contain p-2 rounded-lg shadow-lg"
      />
    </div>
  );
}
