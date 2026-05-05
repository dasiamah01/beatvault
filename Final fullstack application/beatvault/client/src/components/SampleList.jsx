import { Link } from "react-router-dom";

export default function SampleList({ samples, onEdit, onDelete, isLoading }) {
  if (isLoading) {
    return <p className="text-slate-300">Loading samples...</p>;
  }

  if (!samples.length) {
    return <p className="text-slate-400">No samples found.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {samples.map((sample) => (
        <article key={sample.id} className="rounded-xl border border-slate-700 bg-slate-900 p-4 space-y-2">
          <div className="flex justify-between gap-2">
            <h3 className="font-semibold">
              <Link className="hover:text-indigo-300 transition-colors" to={`/samples/${sample.id}`}>
                {sample.name}
              </Link>
            </h3>
            <span className="text-slate-400 text-sm">{sample.bpm ? `${sample.bpm} BPM` : "No BPM"}</span>
          </div>
          <p className="text-sm text-slate-300">
            {sample.musicalKey || "No key"} · {sample.genre || "No genre"} · {sample.mood || "No mood"}
          </p>
          {sample.notes && <p className="text-sm text-slate-400">{sample.notes}</p>}
          <div className="flex gap-2">
            <button onClick={() => onEdit(sample)} className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm text-white">
              Edit
            </button>
            <button onClick={() => onDelete(sample.id)} className="rounded-md bg-rose-600 px-3 py-1.5 text-sm text-white">
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
