import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

export const SearchableSelect = ({
  options = [],
  value = '',
  onChange,
  placeholder = 'Select an option',
  searchPlaceholder = 'Search…',
  emptyText = 'No matching options',
  disabled = false,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const rootRef = useRef(null);
  const selected = options.find((option) => String(option.value) === String(value));
  const filteredOptions = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return term
      ? options.filter((option) => String(option.label).toLocaleLowerCase().includes(term))
      : options;
  }, [options, search]);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const selectOption = (option) => {
    onChange?.(option.value);
    setSearch('');
    setOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={rootRef}>
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-left text-sm text-text-primary outline-none transition-colors focus:border-primary-300 focus:ring-2 focus:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className={selected ? 'truncate' : 'truncate text-text-muted'}>{selected?.label || placeholder}</span>
        <ChevronDown size={16} className={`shrink-0 text-text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && !disabled && (
        <div className="absolute left-0 right-0 z-40 mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-modal">
          <div className="relative border-b border-border p-2">
            <Search size={15} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              autoFocus
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-xl border border-border bg-background py-2 pl-9 pr-3 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-primary-300"
            />
          </div>
          <div role="listbox" className="max-h-60 overflow-y-auto p-1.5">
            {filteredOptions.length ? filteredOptions.map((option) => {
              const active = String(option.value) === String(value);
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => selectOption(option)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${active ? 'bg-primary-500/10 font-medium text-primary-700' : 'text-text-secondary hover:bg-surface-2'}`}
                >
                  <span className="truncate">{option.label}</span>
                  {active && <Check size={15} className="shrink-0" />}
                </button>
              );
            }) : <p className="px-3 py-6 text-center text-sm text-text-muted">{emptyText}</p>}
          </div>
        </div>
      )}
    </div>
  );
};
