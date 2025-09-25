import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-indigo-600 text-white py-4 shadow">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link to="/characters" className="text-2xl font-bold hover:opacity-90">
          Rick & Morty Explorer
        </Link>
        {/* aquí más adelante podrías añadir navegación a Episodios, Ubicaciones, etc. */}
      </div>
    </header>
  );
}
