import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getSampleById } from "../services/api.js";

export default function SampleDetailsPage() {
  const { id } = useParams();
  const [sample, setSample] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSample = async () => {
      try {
        setIsLoading(true);
        setError("");
        const data = await getSampleById(id);
        setSample(data);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load sample");
      } finally {
        setIsLoading(false);
      }
    };

    loadSample();
  }, [id]);

  return (
    <div className="mx-auto max-w-3xl p-4 md:p-8 space-y-5">
      <div>
        <Link className="text-indigo-300 hover:text-indigo-200" to="/">
          Back to library
        </Link>
      </div>

      {isLoading && <p className="text-slate-300">Loading sample...</p>}
      {error && <p className="rounded-md border border-rose-700 bg-rose-950/60 px-3 py-2 text-rose-200">{error}</p>}

      {!isLoading && !error && sample && (
        <article className="rounded-xl border border-slate-700 bg-slate-900 p-5 space-y-3">
          <h1 className="text-2xl font-bold">{sample.name}</h1>
          <p className="text-slate-300">
            {sample.bpm ? `${sample.bpm} BPM` : "No BPM"} · {sample.musicalKey || "No key"} · {sample.genre || "No genre"} ·{" "}
            {sample.mood || "No mood"}
          </p>
          <div className="rounded-lg bg-slate-800 p-3">
            <p className="text-sm text-slate-300">{sample.notes || "No notes yet."}</p>
          </div>
          <p className="text-xs text-slate-400">Created: {new Date(sample.createdAt).toLocaleString()}</p>
        </article>
      )}
    </div>
  );
}
