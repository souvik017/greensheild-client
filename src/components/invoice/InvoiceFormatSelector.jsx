const FORMATS = [
  { id: 'home-solutions', label: 'Home Solutions', subtitle: 'Clean branded invoice' },
  { id: 'pest-control', label: 'Pest Control', subtitle: 'Pest tax invoice' },
  { id: 'general', label: 'General', subtitle: 'GST invoice with buyer details' },
];

const MiniPage = ({ format }) => (
  <div className="mx-auto h-32 w-[6.4rem] rounded-sm border border-slate-300 bg-white p-2 shadow-sm">
    <div className="flex items-center gap-1 border-b border-slate-200 pb-1">
      <span className={`h-4 w-4 rounded-sm ${format === 'home-solutions' ? 'bg-emerald-700' : format === 'pest-control' ? 'bg-green-700' : 'bg-[#1870b8]'}`} />
      <span className="h-1 w-12 rounded bg-slate-700" />
    </div>
    {format === 'general' ? (
      <>
        <div className="mt-1 grid grid-cols-3 gap-0.5">{[0, 1, 2].map((box) => <span key={box} className="h-5 border border-slate-300 p-0.5"><i className="block h-0.5 w-full bg-blue-200" /></span>)}</div>
        <div className="mt-1 h-10 border border-slate-300 bg-[linear-gradient(to_bottom,#dbeafe_20%,white_20%)]" />
        <div className="mt-1 grid grid-cols-2 gap-0.5"><span className="h-4 border border-slate-300"/><span className="h-4 border border-slate-300"/></div>
        <div className="mt-1 h-3 border border-slate-300" />
      </>
    ) : format === 'pest-control' ? (
      <>
        <div className="mt-1 h-2 bg-green-100" />
        <div className="mt-1 grid grid-cols-2 gap-0.5">{[0, 1].map((box) => <span key={box} className="h-5 border border-slate-300" />)}</div>
        <div className="mt-1 h-7 border border-slate-300 bg-[linear-gradient(to_bottom,#dcfce7_22%,white_22%)]" />
        <div className="mt-1 grid grid-cols-3 gap-0.5">{[0, 1, 2].map((cell) => <span key={cell} className="h-4 border border-slate-300" />)}</div>
        <div className="mt-1 flex justify-end"><span className="h-3 w-7 bg-green-100" /></div>
      </>
    ) : (
      <>
        <div className="mt-1 flex items-center justify-between"><span className="h-2 w-7 bg-emerald-100"/><span className="h-2 w-5 bg-slate-200"/></div>
        <div className="mt-1 h-5 border border-slate-200" />
        <div className="mt-1 h-7 border border-slate-200 bg-[linear-gradient(to_bottom,#ecfdf5_25%,white_25%)]" />
        <div className="mt-1 flex justify-end"><span className="h-3 w-7 bg-emerald-100" /></div>
        <div className="mt-1 h-4 border border-slate-200" />
      </>
    )}
  </div>
);

export const InvoiceFormatSelector = ({ value, onChange }) => (
  <fieldset>
    <legend className="mb-2 text-sm font-semibold text-text-primary">Choose invoice format</legend>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {FORMATS.map((format) => {
        const selected = value === format.id;
        return (
          <button
            key={format.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(format.id)}
            className={`rounded-2xl border p-3 text-left transition ${selected ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200' : 'border-border bg-surface hover:border-primary-300'}`}
          >
            <MiniPage format={format.id} />
            <span className="mt-3 block text-sm font-semibold text-text-primary">{format.label}</span>
            <span className="mt-0.5 block text-xs text-text-muted">{format.subtitle}</span>
          </button>
        );
      })}
    </div>
  </fieldset>
);
