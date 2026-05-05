import { useEffect, useState } from "react";
import FilterBar from "./components/FilterBar.jsx";
import SampleForm from "./components/SampleForm.jsx";
import SampleList from "./components/SampleList.jsx";
import { createSample, deleteSample, getSamples, updateSample } from "./services/api.js";

const defaultFilters = {
  search: "",
  genre: "",
  key: "",
  minBpm: "",
  maxBpm: "",
};

export default function App() {
  const [samples, setSamples] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [activeFilters, setActiveFilters] = useState(defaultFilters);
  const [editingSample, setEditingSample] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const loadSamples = async (params = activeFilters) => {
    try {
      setIsLoading(true);
      setError("");
      const cleaned = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== ""));
      const data = await getSamples(cleaned);
      setSamples(data);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load samples");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSamples(defaultFilters);
  }, []);

  const handleSave = async (payload) => {
    try {
      setIsSaving(true);
      setError("");
      if (editingSample) {
        await updateSample(editingSample.id, payload);
      } else {
        await createSample(payload);
      }
      setEditingSample(null);
      await loadSamples(activeFilters);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to save sample");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteSample(id);
      await loadSamples(activeFilters);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete sample");
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = async () => {
    setActiveFilters(filters);
    await loadSamples(filters);
  };

  const handleResetFilters = async () => {
    setFilters(defaultFilters);
    setActiveFilters(defaultFilters);
    await loadSamples(defaultFilters);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl p-4 md:p-8 space-y-5">
        <header>
          <h1 className="text-2xl md:text-3xl font-bold">BeatVault</h1>
          <p className="text-slate-400">Manage your samples by BPM, key, and vibe.</p>
        </header>

        {error && <p className="rounded-md border border-rose-700 bg-rose-950/60 px-3 py-2 text-rose-200">{error}</p>}

        <SampleForm
          editingSample={editingSample}
          onSubmit={handleSave}
          onCancel={() => setEditingSample(null)}
          isSaving={isSaving}
        />

        <FilterBar
          filters={filters}
          onChange={handleFilterChange}
          onApply={handleApplyFilters}
          onReset={handleResetFilters}
        />

        <SampleList
          samples={samples}
          onEdit={setEditingSample}
          onDelete={handleDelete}
          isLoading={isLoading}
        />
      </div>
    </main>
  );
}
