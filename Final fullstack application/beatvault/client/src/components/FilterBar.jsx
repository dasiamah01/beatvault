export default function FilterBar({ filters, onChange, onApply, onReset }) {
  const handleInput = (event) => {
    const { name, value } = event.target;
    onChange(name, value);
  };

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-4 space-y-3">
      <h2 className="text-lg font-semibold">Filter library</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <input
          name="search"
          value={filters.search}
          onChange={handleInput}
          placeholder="Search"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
        <input
          name="genre"
          value={filters.genre}
          onChange={handleInput}
          placeholder="Genre"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
        <input
          name="key"
          value={filters.key}
          onChange={handleInput}
          placeholder="Key"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
        <input
          name="minBpm"
          value={filters.minBpm}
          onChange={handleInput}
          placeholder="Min BPM"
          type="number"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
        <input
          name="maxBpm"
          value={filters.maxBpm}
          onChange={handleInput}
          placeholder="Max BPM"
          type="number"
          className="rounded-md bg-slate-800 border border-slate-700 p-2"
        />
      </div>
      <div className="flex gap-2">
        <button onClick={onApply} className="rounded-md bg-emerald-600 px-4 py-2 text-white">
          Apply
        </button>
        <button onClick={onReset} className="rounded-md border border-slate-600 px-4 py-2">
          Reset
        </button>
      </div>
    </div>
  );
}
