import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ChevronLeft, Layers, Search, X } from 'lucide-react';
import { ASSEMBLY_METADATA, METADATA_BY_ID, SUBSYSTEM_CATEGORIES } from '../registryData';
import type { Language } from '../types';
import type { TranslationDictionary } from '../i18n';

interface Props {
  lang: Language;
  t: TranslationDictionary;
  selectedId: string | null;
  hoveredId: string | null;
  isolatedId: string | null;
  xrayIds: Set<string>;
  onSelect: (id: string) => void;
}

export const AssemblyTreeSidebar: React.FC<Props> = ({
  lang,
  t,
  selectedId,
  hoveredId,
  isolatedId,
  xrayIds,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(SUBSYSTEM_CATEGORIES.map((c) => [c.id, true]))
  );

  const toggleCat = (catId: string) => {
    setExpanded((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const q = query.trim().toLowerCase();
  const isRtl = lang === 'ar';

  return (
    <aside
      className="w-[272px] shrink-0 h-full flex flex-col bg-[#FAF9F6] border-e border-[#D8D5CC] select-none overflow-hidden"
      aria-label={t.assemblyTree}
    >
      <div className="px-3.5 py-2.5 border-b border-[#D8D5CC] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Layers className="w-4 h-4 text-[#FF4D1C] shrink-0" />
          <h2 className="text-[12px] font-semibold tracking-tight text-[#1A1B1E] truncate">
            {t.assemblyTree}
          </h2>
        </div>
        <span className="font-mono-tech text-[11px] text-[#7E8087] shrink-0">
          {ASSEMBLY_METADATA.length}
        </span>
      </div>

      <div className="px-3 py-2 border-b border-[#D8D5CC] bg-[#F4F3EF]">
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-[#7E8087] absolute start-2.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchAssemblies}
            className="w-full bg-[#FAF9F6] border border-[#D8D5CC] focus:border-[#FF4D1C] outline-none text-[12px] text-[#1A1B1E] ps-8 pe-7 py-1.5"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute end-1.5 p-0.5 text-[#7E8087] hover:text-[#1A1B1E]"
              aria-label={t.close}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-1">
        {SUBSYSTEM_CATEGORIES.map((cat) => {
          const items = cat.assemblyIds
            .map((id) => METADATA_BY_ID[id])
            .filter((item) => {
              if (!item) return false;
              if (!q) return true;
              return (
                item.nameEn.toLowerCase().includes(q) ||
                item.nameAr.includes(q) ||
                item.id.toLowerCase().includes(q)
              );
            });

          if (q && items.length === 0) return null;
          const isOpen = q ? true : Boolean(expanded[cat.id]);

          return (
            <div key={cat.id} className="border-b border-[#ECEAE3] last:border-b-0">
              <button
                type="button"
                onClick={() => toggleCat(cat.id)}
                className="w-full px-3 py-2 flex items-center justify-between gap-2 text-start hover:bg-[#ECEAE3]/70 transition-colors"
              >
                <span className="text-[11px] font-semibold text-[#1A1B1E] truncate">
                  {isRtl ? cat.nameAr : cat.nameEn}
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-[#7E8087]">
                  <span className="font-mono-tech text-[10px]">{items.length}</span>
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : isRtl ? (
                    <ChevronLeft className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="pb-1">
                  {items.map((item) => {
                    const isSelected = selectedId === item.id;
                    const isHovered = hoveredId === item.id;
                    const isChild = Boolean(item.parentId);
                    const isIsolated = isolatedId === item.id;
                    const isXray = xrayIds.has(item.id);

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelect(item.id)}
                        className={`w-full py-1.5 px-3 text-start flex items-center justify-between gap-2 transition-colors ${
                          isChild ? 'ps-6' : ''
                        } ${
                          isSelected
                            ? 'bg-[#FF4D1C]/12 text-[#1A1B1E] font-medium'
                            : isHovered
                            ? 'bg-[#ECEAE3] text-[#1A1B1E]'
                            : 'text-[#5C5E64] hover:bg-[#ECEAE3]/60 hover:text-[#1A1B1E]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-1.5 h-1.5 shrink-0 ${
                              isSelected
                                ? 'bg-[#FF4D1C]'
                                : isChild
                                ? 'bg-[#B8B4A8]'
                                : 'bg-[#5C5E64]'
                            }`}
                          />
                          <span className="text-[12px] truncate">
                            {isRtl ? item.nameAr : item.nameEn}
                          </span>
                        </div>
                        {(isIsolated || isXray) && (
                          <span className="font-mono-tech text-[9px] text-[#FF4D1C] shrink-0">
                            {isIsolated ? 'ISO' : 'XR'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {q &&
          SUBSYSTEM_CATEGORIES.every((cat) =>
            cat.assemblyIds.every((id) => {
              const item = METADATA_BY_ID[id];
              return (
                !item ||
                (!item.nameEn.toLowerCase().includes(q) &&
                  !item.nameAr.includes(q) &&
                  !item.id.toLowerCase().includes(q))
              );
            })
          ) && (
            <div className="p-4 text-center text-[12px] text-[#7E8087]">{t.noMatches}</div>
          )}
      </div>
    </aside>
  );
};
