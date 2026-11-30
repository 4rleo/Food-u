import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  tabs: readonly TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  /** Nombre accesible del grupo de pestañas. */
  label: string;
  children: ReactNode;
}

export default function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
  children,
}: TabsProps<T>) {
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else return;
    e.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className="inline-flex rounded-lg bg-[#E6EDFC] p-1"
      >
        {tabs.map((tab, i) => {
          const selected = tab.id === value;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`rounded-md px-4 py-2 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#5B87E6] ${
                selected
                  ? "bg-white text-[#0E1B3D] shadow-sm"
                  : "text-[#4A5A80] hover:text-[#0E1B3D]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${value}`}
        className="mt-8"
      >
        {children}
      </div>
    </div>
  );
}
