import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { rm } from "../api/rm";

export default function CharacterDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr(null);
    rm.characterById(id)
      .then(d => { if (alive) setData(d); })
      .catch(e => { if (alive) setErr(e); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [id]);

  if (loading) return <div className="p-6">Cargando…</div>;
  if (err) return (
    <div className="p-6">
      <p className="mb-3 text-red-600">Error: {String(err?.message || err)}</p>
      <button className="px-3 py-2 border rounded" onClick={() => navigate(-1)}>Volver</button>
    </div>
  );

  if (!data) return null;

  return (
    <div className="max-w-5xl mx-auto p-4">
      <Link className="inline-block mb-4 text-blue-600" to="/characters">← Volver</Link>
      <div className="grid sm:grid-cols-[280px,1fr] gap-6">
        <img className="rounded-xl w-full" src={data.image} alt={data.name} />
        <div>
          <h1 className="text-3xl font-semibold mb-2">{data.name}</h1>
          <p><strong>Estado:</strong> {data.status}</p>
          <p><strong>Especie:</strong> {data.species}</p>
          <p><strong>Género:</strong> {data.gender}</p>
          <p><strong>Origen:</strong> {data.origin?.name}</p>
          <p><strong>Ubicación:</strong> {data.location?.name}</p>
          <p><strong>Episodios:</strong> {data.episode?.length ?? 0}</p>
        </div>
      </div>
    </div>
  );
}
