import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  bpm: "",
  musicalKey: "",
  genre: "",
  mood: "",
  notes: "",
};

export default function SampleForm({ editingSample, onSubmit, onCancel, isSaving }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingSample) {
      setForm({
        name: editingSample.name || "",
        bpm: editingSample.bpm ?? "",
        musicalKey: editingSample.musicalKey || "",
        genre: editingSample.genre || "",
        mood: editingSample.mood || "",
        notes: editingSample.notes || "",
      });
      return;
    }
    setForm(initialForm);
  }, [editingSample]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-slate-700 bg-slate-900 p-4 space-y-3">
      <h2 className="text-lg font-semibold">{editingSample ? "Edit sample" : "Add sample"}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          required
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Sample name"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
        <input
          name="bpm"
          value={form.bpm}
          onChange={handleChange}
          placeholder="BPM (e.g. 140)"
          type="number"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
        <input
          name="musicalKey"
          value={form.musicalKey}
          onChange={handleChange}
          placeholder="Key (e.g. Am)"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
        <input
          name="genre"
          value={form.genre}
          onChange={handleChange}
          placeholder="Genre"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
        <input
          name="mood"
          value={form.mood}
          onChange={handleChange}
          placeholder="Mood"
          className="rounded-md bg-slate-800 border border-slate-700 p-2 md:col-span-2"
        />
      </div>
      <textarea
        name="notes"
        value={form.notes}
        onChange={handleChange}
        placeholder="Notes"
        rows={3}
        className="w-full rounded-md bg-slate-800 border border-slate-700 p-2"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-md bg-indigo-600 px-4 py-2 text-white disabled:opacity-60"
        >
          {isSaving ? "Saving..." : editingSample ? "Update sample" : "Create sample"}
        </button>
        {editingSample && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-slate-600 px-4 py-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
