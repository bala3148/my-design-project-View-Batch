import { useState, useRef, useEffect } from "react";

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const imgRulesApiIcon = `${assetPathPrefix}/91ec4.svg`;
const imgAnalyzerIcon = `${assetPathPrefix}/ffcc9.svg`;
const imgGroup12713 = `${assetPathPrefix}/cb4ba.svg`;
const imgGroup12712 = `${assetPathPrefix}/0c679.svg`;
const imgChevron = `${assetPathPrefix}/460a4.svg`;
const imgChevronDown = `${assetPathPrefix}/31147.svg`;
const imgEye = `${assetPathPrefix}/58c21.svg`;
const imgChevronDownMinor = `${assetPathPrefix}/ec258.svg`;
const imgRefreshCcw01 = `${assetPathPrefix}/0fc1d.svg`;
const imgAsendingDesending = `${assetPathPrefix}/02695.svg`;
const imgSettings04 = `${assetPathPrefix}/13be5.svg`;
const imgOnholdCarretDown = `${assetPathPrefix}/cc6c3.svg`;
const imgChevronLeft = `${assetPathPrefix}/853fa.svg`;
const imgMap = `${assetPathPrefix}/b45e5.svg`;
const imgListView1 = `${assetPathPrefix}/3c4cf.svg`;
const imgDots = `${assetPathPrefix}/9b8f1.svg`;
const imgCurbLogo = `${assetPathPrefix}/4deda.svg`;

interface Row {
  id: string;
  rowType: "batch" | "standard" | "scenario";
  policy: string;
  modification: string;
  createdOn: string;
  status: "Unpublished" | "Published";
  street: string;
  side: string;
  from: string;
  to: string;
  source: string;
}

// Sub-items under "General Management". Items whose name includes "Scenario" are scenario-type.
const GM_SUB_ITEMS = [
  "Policies",
  "General",
  "Newly Created 89",
  "Newly Created Scenario 2",
  "Newly Created Scenario 43",
  "Rate Charges Fixes",
  "Supply Data Fixes",
];

const PROJECT_GROUPS = ["General Management", "Downtown Core", "Waterfront District"];

// Table data keyed by sub-item selection
const ROWS_BY_SCENARIO: Record<string, Row[]> = {
  "General": [
    { id: "103860", rowType: "standard", policy: "No Parking",   modification: "Addition", createdOn: "22 Jan 2026", status: "Unpublished", street: "MAIN STREET WEST", side: "North", from: "A point 120m west of Oak Ave",  to: "A point 340m west of Oak Ave",  source: "CurbIQ" },
    { id: "103859", rowType: "standard", policy: "Loading Zone",  modification: "Revision", createdOn: "21 Jan 2026", status: "Published",   street: "COMMERCE BLVD",    side: "South", from: "A point 55m east of Pine St",   to: "A point 200m east of Pine St",  source: "Tyler Software" },
  ],
  "Newly Created 89": [
    { id: "B103870", rowType: "batch", policy: "Parking",     modification: "Addition", createdOn: "23 Jan 2026", status: "Unpublished", street: "KING STREET EAST", side: "East", from: "A point 80m north of River Rd",   to: "A point 210m north of River Rd",  source: "CH. 950, Sch. 19" },
    { id: "B103871", rowType: "batch", policy: "Paid Parking", modification: "Deletion", createdOn: "23 Jan 2026", status: "Unpublished", street: "QUEEN AVENUE",     side: "West", from: "A point 400m south of Bridge St", to: "A point 560m south of Bridge St", source: "Curb Converter" },
  ],
  "Newly Created Scenario 2": [
    { id: "103880", rowType: "scenario", policy: "Bus Stop",    modification: "Addition", createdOn: "24 Jan 2026", status: "Unpublished", street: "TRANSIT CORRIDOR", side: "North", from: "A point 30m west of Central Ave",    to: "A point 95m west of Central Ave",     source: "CurbIQ" },
    { id: "103881", rowType: "scenario", policy: "Taxi Stand",  modification: "Revision", createdOn: "24 Jan 2026", status: "Published",   street: "AIRPORT ROAD",    side: "South", from: "A point 200m east of Terminal Dr",  to: "A point 350m east of Terminal Dr",   source: "Tyler Software" },
    { id: "103882", rowType: "scenario", policy: "No Stopping", modification: "Addition", createdOn: "25 Jan 2026", status: "Unpublished", street: "BYPASS HIGHWAY",   side: "East",  from: "A point 500m north of Junction Blvd", to: "A point 700m north of Junction Blvd", source: "CH. 950, Sch. 19" },
  ],
  "Newly Created Scenario 43": [
    { id: "103890", rowType: "scenario", policy: "Permit Parking",    modification: "Addition", createdOn: "25 Jan 2026", status: "Unpublished", street: "RESIDENTIAL GROVE", side: "West",  from: "A point 10m south of Elm St",  to: "A point 180m south of Elm St", source: "Curb Converter" },
    { id: "103891", rowType: "scenario", policy: "Fire Hydrant Zone", modification: "Deletion", createdOn: "26 Jan 2026", status: "Unpublished", street: "MAPLE CRESCENT",   side: "North", from: "A point 5m east of Cedar Rd",  to: "A point 25m east of Cedar Rd", source: "CurbIQ" },
  ],
  "Rate Charges Fixes": [
    { id: "B103856", rowType: "batch",    policy: "Parking",     modification: "Addition", createdOn: "20 Jan 2026", status: "Unpublished", street: "14TH STREET NORTH",  side: "South", from: "A point 854m west of Unnamed Street", to: "A point 906m west of Unnamed Street", source: "CH. 950, Sch. 19" },
    { id: "103854",  rowType: "standard", policy: "No Stopping", modification: "Revision", createdOn: "18 Jan 2026", status: "Unpublished", street: "SOUTH MAIN AVENUE",   side: "North", from: "A point 672m east of Unnamed Street", to: "A point 512m east of Unnamed Street", source: "Tyler Software" },
    { id: "103853",  rowType: "scenario", policy: "Paid Parking", modification: "Deletion", createdOn: "15 Jan 2026", status: "Published",  street: "EAST PARKWAY DRIVE", side: "East",  from: "A point 402m north of Unnamed Street", to: "A point 367m north of Unnamed Street", source: "Curb Converter" },
  ],
  "Supply Data Fixes": [
    { id: "103900", rowType: "standard", policy: "Metered Parking", modification: "Revision", createdOn: "27 Jan 2026", status: "Published",   street: "WEST HARBOR BLVD",   side: "South", from: "A point 300m west of Dock St",    to: "A point 480m west of Dock St",    source: "Tyler Software" },
    { id: "103901", rowType: "standard", policy: "Tow Away Zone",   modification: "Addition", createdOn: "27 Jan 2026", status: "Unpublished", street: "INDUSTRIAL PARKWAY", side: "East",  from: "A point 100m north of Factory Rd", to: "A point 250m north of Factory Rd", source: "CurbIQ" },
  ],
};

const TABLE_ROWS: Row[] = [
  { id: "B103856", rowType: "batch",    policy: "Parking",     modification: "Addition",  createdOn: "20 Jan 2026", status: "Unpublished", street: "14TH STREET NORTH",  side: "South", from: "A point 854m west of Unnamed Street", to: "A point 906m west of Unnamed Street", source: "CH. 950, Sch. 19" },
  { id: "103854",  rowType: "standard", policy: "No Stopping", modification: "Revision",  createdOn: "18 Jan 2026", status: "Unpublished", street: "SOUTH MAIN AVENUE",   side: "North", from: "A point 672m east of Unnamed Street", to: "A point 512m east of Unnamed Street", source: "Tyler Software" },
  { id: "103853",  rowType: "scenario", policy: "Paid Parking", modification: "Deletion", createdOn: "15 Jan 2026", status: "Published",   street: "EAST PARKWAY DRIVE", side: "East",  from: "A point 402m north of Unnamed Street", to: "A point 367m north of Unnamed Street", source: "Curb Converter" },
];

function useDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent | KeyboardEvent) {
      if (e instanceof KeyboardEvent && e.key === "Escape") { setOpen(false); return; }
      if (e instanceof MouseEvent && ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    document.addEventListener("keydown", handle);
    return () => { document.removeEventListener("mousedown", handle); document.removeEventListener("keydown", handle); };
  }, [open]);
  return { open, setOpen, ref };
}

function ProjectDropdown({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { open, setOpen, ref } = useDropdown();
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select project group"
        className="bg-white border border-[#d1d5db] shadow-[0px_1px_0.5px_rgba(23,23,28,0.1)] flex items-center gap-2 px-3 py-[7px] rounded-[8px] min-h-[36px] w-[224px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] hover:border-[#9ca3af] transition-colors"
      >
        <span className="flex-1 font-['Inter'] font-normal leading-5 text-[#111827] text-[14px] text-left truncate">{value}</span>
        <img alt="" src={imgChevron} width={14} height={14} className={`shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul role="listbox" className="absolute left-0 top-[calc(100%+4px)] z-50 w-full bg-white border border-[#e5e7eb] rounded-[10px] shadow-[0px_8px_24px_rgba(0,0,0,0.12),0px_2px_6px_rgba(0,0,0,0.06)] py-1.5 overflow-hidden">
          {PROJECT_GROUPS.map(opt => (
            <li key={opt} role="option" aria-selected={value === opt}>
              <button
                onClick={() => { onChange(opt); setOpen(false); }}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left font-['Inter'] font-normal text-[14px] transition-colors focus:outline-none focus-visible:bg-[#f0f7fa] ${value === opt ? "text-[#217f9c] font-medium bg-[#eaf5f9]" : "text-[#374151] hover:bg-[#f9fafb]"}`}
              >
                {opt}
                {value === opt && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7L5.5 10.5L12 3.5" stroke="#217f9c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ScenarioDropdown({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { open, setOpen, ref } = useDropdown();
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select scenario"
        className="bg-white border border-[#d1d5db] shadow-[0px_1px_0.5px_rgba(23,23,28,0.1)] flex items-center gap-2 px-3 py-[7px] rounded-[8px] min-h-[36px] w-[224px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] hover:border-[#9ca3af] transition-colors"
      >
        <span className="flex-1 font-['Inter'] font-normal leading-5 text-[#111827] text-[14px] text-left truncate">{value}</span>
        <img alt="" src={imgChevron} width={14} height={14} className={`shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul role="listbox" aria-label="Scenario options" className="absolute left-0 top-[calc(100%+4px)] z-50 w-full bg-white border border-[#e5e7eb] rounded-[10px] shadow-[0px_8px_24px_rgba(0,0,0,0.12),0px_2px_6px_rgba(0,0,0,0.06)] py-1.5 overflow-hidden">
          {GM_SUB_ITEMS.map(opt => {
            const isScenarioItem = opt.toLowerCase().includes("scenario");
            return (
              <li key={opt} role="option" aria-selected={value === opt}>
                <button
                  onClick={() => { onChange(opt); setOpen(false); }}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left font-['Inter'] text-[14px] transition-colors focus:outline-none focus-visible:bg-[#f0f7fa] ${value === opt ? "text-[#217f9c] font-medium bg-[#eaf5f9]" : "font-normal text-[#374151] hover:bg-[#f9fafb]"}`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    {isScenarioItem && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#f59e0b] shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{opt}</span>
                  </span>
                  {value === opt && (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 7L5.5 10.5L12 3.5" stroke="#217f9c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: "Unpublished" | "Published" }) {
  if (status === "Published") {
    return (
      <div className="bg-[#ebf8f1] flex items-center justify-center px-[10px] py-[2px] rounded-[28px]">
        <p className="font-['Poppins'] font-medium leading-[20px] text-[#247f4b] text-[14px] whitespace-nowrap">
          Published
        </p>
      </div>
    );
  }
  return (
    <div className="bg-[#eff6ff] flex items-center justify-center px-[10px] py-[2px] rounded-[28px]">
      <p className="font-['Poppins'] font-medium leading-[20px] text-[#2563eb] text-[14px] whitespace-nowrap">
        Unpublished
      </p>
    </div>
  );
}

function Checkbox({
  checked,
  indeterminate,
  onChange,
  label,
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      role="checkbox"
      aria-checked={indeterminate ? "mixed" : checked}
      aria-label={label}
      onClick={onChange}
      className={`relative rounded-[6px] shrink-0 size-[20px] border flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4692a9] focus-visible:ring-offset-1 transition-colors ${
        checked || indeterminate
          ? "bg-[#4692a9] border-[#4692a9]"
          : "bg-white border-[#d1d5db]"
      }`}
      style={{ minWidth: 20, minHeight: 20 }}
    >
      {indeterminate && !checked && (
        <span className="block w-[10px] h-[2px] bg-white rounded-sm" />
      )}
      {checked && (
        <svg
          width="12"
          height="9"
          viewBox="0 0 12 9"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 4L4.5 7.5L11 1"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

function BatchView({ onBack }: { onBack: () => void }) {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const batchHeaders = ["Policy ID", "Street Name", "Policy Type", "Reason", "Action", "User", "Created On", "Published On"];
  const batchRows = [
    ["B103856", "Wilson Boulevard", "No Parking", "No Parking", "Addition", "Hari", "2026-09-07", "N/A"],
    ["B103856", "Key Boulevard", "No Parking", "No Parking", "Addition", "Hari", "2026-09-07", "N/A"],
    ["B103856", "North Lynn Street", "No Parking", "No Parking", "Addition", "Hari", "2026-09-07", "N/A"],
  ];
  const selectedCount = selectedRows.size;

  return (
    <main className="bg-[#f9fafb] flex-1 flex flex-col p-[24px]">
      <div className="bg-white border border-[#e8eaed] flex flex-col flex-1 overflow-hidden rounded-[16px] shadow-[0px_1px_3px_rgba(23,23,28,0.1),0px_1px_2px_rgba(23,23,28,0.06)]">
        <div className="h-[54px] border-b border-[#e8eaed] flex items-center gap-3 px-4 shrink-0">
          <button onClick={onBack} aria-label="Back to list view" className="size-5 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M12.5 4.5L7 10L12.5 15.5" stroke="#374151" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <p className="font-['Roboto'] font-medium text-[20px] text-[#111827]">View Batch No. - B103856</p>
        </div>
        <div className="h-[68px] border-b border-[#e8eaed] flex items-center justify-between px-4 shrink-0">
          <button className="h-[36px] px-3 rounded-[6px] border border-[#4c9bb3] bg-white text-[#217f9c] font-['Inter'] font-medium text-[14px] flex items-center gap-2">
            <img src={imgSettings04} alt="" width={16} height={16} className="hidden" />
            Edit
          </button>
          <div className="flex items-center gap-3">
            <button className="h-[36px] px-3 rounded-[6px] border border-[#e8eaed] bg-[#f3f4f6] text-[#374151] font-['Poppins'] font-medium text-[14px] flex items-center gap-2">
              <img src={imgEye} alt="" width={16} height={16} />
              Columns
              <img src={imgChevronDownMinor} alt="" width={14} height={14} />
            </button>
            <button
              aria-label={selectedCount > 0 ? "Reset table selection" : "Refresh table"}
              onClick={() => setSelectedRows(new Set())}
              className="size-[36px] rounded-[6px] border border-[#e8eaed] bg-[#f3f4f6] flex items-center justify-center"
            >
              {selectedCount > 0 ? (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M3.25 6.5A6.5 6.5 0 1 1 2.5 10" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M3.25 2.75V6.5H7" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 5.75V9L11.25 10.25" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <img src={imgRefreshCcw01} alt="" width={20} height={20} />
              )}
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto">
          <table className="w-full table-fixed border-collapse">
            <colgroup>
              <col className="w-[60px]" />
              {batchHeaders.map((_, index) => <col key={index} />)}
            </colgroup>
            <thead>
              <tr className="h-[48px] bg-[#f9fafb]">
                <th className="border-b border-r border-[#e8eaed] px-5 text-left">
                  <span className="block size-[20px] rounded-[6px] border border-[#d1d5db] bg-white" />
                </th>
                {batchHeaders.map((header) => (
                  <th key={header} className="border-b border-r border-[#e8eaed] px-5 text-left">
                    <span className="font-['Roboto'] font-medium text-[14px] text-[#111827]">{header}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {batchRows.map((row, rowIndex) => (
                <tr key={rowIndex} className={`h-[58px] ${selectedRows.has(rowIndex) ? "bg-[#217f9c]/[0.18]" : rowIndex % 2 === 1 ? "bg-[#f9fafb]" : "bg-white"}`}>
                  <td className="border-b border-r border-[#f3f4f6] px-5">
                    <Checkbox
                      checked={selectedRows.has(rowIndex)}
                      onChange={() => setSelectedRows((previous) => {
                        const next = new Set(previous);
                        if (next.has(rowIndex)) next.delete(rowIndex);
                        else next.add(rowIndex);
                        return next;
                      })}
                      label={`Select batch row ${rowIndex + 1} (${row[0]})`}
                    />
                  </td>
                  {row.map((cell, index) => (
                    <td key={index} className="border-b border-r border-[#f3f4f6] px-5 font-['Roboto'] text-[14px] text-[#374151]">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
 
function BulkActionBar({
  selectedCount,
  selectedRows,
  onPublish,
  onEdit,
  onViewBatch,
  onExport,
  onDelete,
  onDeleteScenario,
}: {
  selectedCount: number;
  selectedRows: Row[];
  onPublish: () => void;
  onEdit: () => void;
  onViewBatch: () => void;
  onExport: () => void;
  onDelete: () => void;
  onDeleteScenario: () => void;
}) {
  const isBatchPolicy = selectedRows.some((r) => r.rowType === "batch");
  const isScenario = selectedRows.some((r) => r.rowType === "scenario");
  const { open, setOpen, ref } = useDropdown();

  return (
    <div
      role="group"
      aria-label={`Bulk actions — ${selectedCount} row${selectedCount !== 1 ? "s" : ""} selected`}
      className="flex items-center gap-2 shrink-0"
    >
      {/* Primary: Publish */}
      <button
        onClick={onPublish}
        aria-label="Publish selected rows"
        className="min-h-[36px] px-3.5 py-1.5 rounded-[6px] bg-[#217f9c] text-white font-['Poppins'] font-medium text-[13px] whitespace-nowrap flex items-center gap-1.5 hover:bg-[#1a6a83] active:bg-[#155a70] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] focus-visible:ring-offset-1 transition-colors shadow-[0px_1px_2px_rgba(0,0,0,0.12)]"
      >
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
          <path d="M6.5 1.5V9M6.5 1.5L3.5 4.5M6.5 1.5L9.5 4.5M1.5 11H11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Publish
      </button>

      {/* Secondary: Edit — only when exactly one row is selected */}
      {selectedRows.length === 1 && (
        <button
          onClick={onEdit}
          aria-label="Edit selected row"
          className="min-h-[36px] px-3.5 py-1.5 rounded-[6px] bg-white border border-[#c5dfe8] text-[#374151] font-['Poppins'] font-medium text-[13px] whitespace-nowrap flex items-center gap-1.5 hover:bg-[#f4fafb] active:bg-[#e8f4f7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] focus-visible:ring-offset-1 transition-colors shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M9 2L11 4L4.5 10.5H2.5V8.5L9 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Edit
        </button>
      )}

      {isBatchPolicy && selectedRows.length === 1 && (
        <button onClick={onViewBatch} className="min-h-[36px] px-3.5 py-1.5 rounded-[6px] bg-white border border-[#4692a9] text-[#217f9c] font-['Poppins'] font-medium text-[13px] whitespace-nowrap flex items-center gap-1.5 hover:bg-[#f4fafb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] focus-visible:ring-offset-1 transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
          View Batch
        </button>
      )}

      <button onClick={onExport} className="min-h-[36px] px-3.5 py-1.5 rounded-[6px] bg-white border border-[#4692a9] text-[#374151] font-['Poppins'] font-medium text-[13px] whitespace-nowrap flex items-center gap-1.5 hover:bg-[#f4fafb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] focus-visible:ring-offset-1 transition-colors">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 1.5V9M7 9L4.5 6.5M7 9L9.5 6.5M2 12H12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Export
      </button>

      <button onClick={onDelete} className="min-h-[36px] px-3.5 py-1.5 rounded-[6px] bg-white border border-[#ef4444] text-[#dc2626] font-['Poppins'] font-medium text-[13px] whitespace-nowrap flex items-center gap-1.5 hover:bg-[#fef2f2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4444] focus-visible:ring-offset-1 transition-colors">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 3.5H12M5 3.5V2.5C5 2.22 5.22 2 5.5 2H8.5C8.78 2 9 2.22 9 2.5V3.5M3.5 3.5L4 11.5C4.05 11.78 4.28 12 4.56 12H9.44C9.72 12 9.95 11.78 10 11.5L10.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        </svg>
        Delete
      </button>

      <button onClick={onDeleteScenario} className="min-h-[36px] px-3.5 py-1.5 rounded-[6px] bg-white border border-[#ef4444] text-[#dc2626] font-['Poppins'] font-medium text-[13px] whitespace-nowrap flex items-center gap-1.5 hover:bg-[#fef2f2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4444] focus-visible:ring-offset-1 transition-colors">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 3.5H12M5 3.5V2.5C5 2.22 5.22 2 5.5 2H8.5C8.78 2 9 2.22 9 2.5V3.5M3.5 3.5L4 11.5C4.05 11.78 4.28 12 4.56 12H9.44C9.72 12 9.95 11.78 10 11.5L10.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        </svg>
        Delete Scenario
      </button>
    </div>
  );
}

export default function App() {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [projectGroup, setProjectGroup] = useState("General Management - Rate Charges Fixes");
  const [scenarioItem, setScenarioItem] = useState("Policies");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("Proposed Changes");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [screen, setScreen] = useState<"list" | "selected" | "batch">("list");
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());
  const [statusOverrides, setStatusOverrides] = useState<Record<string, "Unpublished" | "Published">>({});
  const [editedRows, setEditedRows] = useState<Record<string, Partial<Row>>>({});
  const [toast, setToast] = useState("");
  const [sort, setSort] = useState<{ key: keyof Row; direction: "asc" | "desc" } | null>(null);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [editingRow, setEditingRow] = useState<Row | null>(null);
  const [editPolicy, setEditPolicy] = useState("");
  const [editModification, setEditModification] = useState("");
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [viewBatchOpen, setViewBatchOpen] = useState(false);
  const statusDropdown = useDropdown();
  const columnsDropdown = useDropdown();

  const isGM = projectGroup.startsWith("General Management");
  const baseRows = scenarioItem === "General"
    ? TABLE_ROWS
    : (ROWS_BY_SCENARIO[scenarioItem] ?? TABLE_ROWS);
  let tableRows = baseRows
    .filter((row) => !deletedIds.has(row.id))
    .map((row) => ({ ...row, ...editedRows[row.id], status: statusOverrides[row.id] ?? row.status }))
    .filter((row) => statusFilter === "All" || row.status === statusFilter);
  if (sort) {
    tableRows = [...tableRows].sort((a, b) => {
      const av = String(a[sort.key] ?? "");
      const bv = String(b[sort.key] ?? "");
      return av.localeCompare(bv, undefined, { numeric: true }) * (sort.direction === "asc" ? 1 : -1);
    });
  }

  const allIds = tableRows.map((r) => r.id);
  const allSelected = allIds.length > 0 && allIds.every((id) => selectedRows.has(id));
  const someSelected = allIds.some((id) => selectedRows.has(id)) && !allSelected;
  const selectedCount = selectedRows.size;
  const selectedRowObjects = tableRows.filter((r) => selectedRows.has(r.id));

  function toggleAll() {
    if (allSelected) {
      setSelectedRows(new Set());
      setScreen("list");
    } else {
      setSelectedRows(new Set(allIds));
      setScreen("selected");
    }
  }

  function toggleRow(id: string) {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      setScreen(next.size > 0 ? "selected" : "list");
      return next;
    });
  }

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  function publishSelected() {
    setStatusOverrides((prev) => {
      const next = { ...prev };
      selectedRowObjects.forEach((row) => { next[row.id] = "Published"; });
      return next;
    });
    showToast(`${selectedRowObjects.length} row${selectedRowObjects.length === 1 ? "" : "s"} published`);
  }

  function deleteSelected() {
    setDeletedIds((prev) => {
      const next = new Set(prev);
      selectedRowObjects.forEach((row) => next.add(row.id));
      return next;
    });
    setSelectedRows(new Set());
    showToast("Selected rows deleted");
  }

  function openEdit(row: Row) {
    setEditingRow(row);
    setEditPolicy(row.policy);
    setEditModification(row.modification);
  }

  function saveEdit() {
    if (!editingRow) return;
    setEditedRows((prev) => ({
      ...prev,
      [editingRow.id]: { policy: editPolicy, modification: editModification },
    }));
    setEditingRow(null);
    showToast(`Policy ${editingRow.id} updated`);
  }

  function refreshTable() {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      showToast("Table refreshed");
    }, 650);
  }

  function resetTableSelection() {
    setSelectedRows(new Set());
    setScreen("list");
  }

  const noop = () => {};

  const tableHeaders = [
    "Policy ID",
    "Policy",
    "Modification",
    "Created On",
    "Status",
    "Street",
    "Side",
    "From",
    "To",
    "Source",
  ];
  const tableColumnWidths = [172, 172, 184, 180, 172, 172, 172, 172, 172, 172];
  const visibleTableHeaders = tableHeaders.filter((header) => !hiddenColumns.has(header));

  return (
    <div className="bg-white relative w-screen h-screen min-w-0 min-h-0 flex overflow-hidden">
      {/* Left Navigation Panel */}
      <nav
        aria-label="Main navigation"
        className="bg-[#2a2d40] flex flex-col gap-4 items-center py-4 w-[72px] h-screen shrink-0 fixed left-0 top-0 z-20"
      >
        <div className="flex flex-col gap-1 items-center px-2 py-1 w-full">
          <div className="flex flex-col gap-[4px] h-[66px] items-center justify-center px-[8px] py-[4px] w-[72px]">
            <div className="flex flex-col items-center justify-center p-[4px]">
              <div className="relative shrink-0 size-[36px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup12712} />
              </div>
            </div>
            <p className="font-['Roboto'] font-medium text-[11px] text-center text-white leading-normal">Viewer</p>
          </div>
        </div>
        <div className="flex flex-col gap-1 items-center px-2 py-1 w-full">
          <div aria-current="page" className="relative flex flex-col gap-[4px] h-[66px] items-center justify-center px-[8px] py-[4px] w-[72px] bg-[#454650]">
            <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[4px] bg-[#FF003B]" />
            <div className="flex flex-col h-[44px] items-center justify-center p-[4px] w-[44px]">
              <div className="h-[36px] relative shrink-0 w-[36px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup12713} />
              </div>
            </div>
            <p className="font-['Roboto'] font-medium text-[11px] text-center text-white leading-normal">Manager</p>
          </div>
        </div>
        <div className="flex flex-col gap-1 items-center px-2 py-1 w-full">
          <div className="flex flex-col gap-[4px] h-[66px] items-center justify-center px-[8px] py-[4px] w-[72px]">
            <div className="flex flex-col items-center justify-center size-[44px]">
              <div className="h-[35px] relative shrink-0 w-[36px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAnalyzerIcon} />
              </div>
            </div>
            <p className="font-['Roboto'] font-medium text-[11px] text-center text-white leading-normal">Analyzer</p>
          </div>
        </div>
        <div className="flex flex-col gap-1 items-center px-2 py-1 w-full">
          <div className="flex flex-col gap-[4px] h-[66px] items-center justify-center px-[8px] py-[4px] w-[72px]">
            <div className="flex flex-col items-center justify-center size-[44px]">
              <div className="relative shrink-0 size-[36px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRulesApiIcon} />
              </div>
            </div>
            <p className="font-['Roboto'] font-medium text-[11px] text-center text-white leading-normal">Rules API</p>
          </div>
        </div>
        <div className="flex-1" />
        <div className="flex flex-col gap-3 items-center pb-2">
          <button aria-label="More options" className="flex items-center justify-center size-[44px] rounded-full hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <img src={imgDots} alt="" width={20} height={20} className="brightness-0 invert" />
          </button>
          <button aria-label="Settings" className="flex items-center justify-center size-[44px] rounded-full hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <img src={imgSettings04} alt="" width={20} height={20} className="brightness-0 invert" />
          </button>
          <div className="bg-[#4692a9] flex items-center justify-center size-[32px] rounded-full">
            <span className="font-['Roboto'] font-bold text-white text-[12px]">VS</span>
          </div>
          <div className="flex items-center justify-center size-[36px]">
            <img src={imgCurbLogo} alt="CurbIQ" width={36} height={36} className="block max-w-none" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <header className="absolute left-[72px] right-0 top-0 h-[76px] bg-white border-b border-[#d1d5db] flex items-center px-5 z-10">
        <p className="flex-1 font-['Roboto'] font-semibold text-[24px] leading-[28px] text-[#111827]">
          List View - Proposed Changes
        </p>
        <div className="bg-[#f9fafb] border border-[#e8eaed] flex items-center rounded-[8px] p-[0.5px] h-[36px] w-[74px]">
          <button aria-label="Map view" className="size-[36px] flex items-center justify-center rounded-[8px]">
            <img src={imgMap} alt="" width={20} height={20} />
          </button>
          <button aria-label="List view" aria-pressed="true" className="size-[36px] flex items-center justify-center rounded-[8px] bg-[#217f9c]">
            <img src={imgListView1} alt="" width={20} height={20} />
          </button>
        </div>
      </header>
      <div className="absolute left-[72px] right-0 top-[76px] bottom-0 min-w-0 flex flex-col">
        {/* Page Content */}
        {screen === "batch" ? (
          <BatchView onBack={resetTableSelection} />
        ) : (
        <main className="bg-[#f9fafb] flex-1 flex flex-col p-[24px]">
          <div className="bg-white border border-[#e8eaed] flex flex-col flex-1 overflow-hidden rounded-[16px] shadow-[0px_1px_3px_0px_rgba(23,23,28,0.1),0px_1px_2px_0px_rgba(23,23,28,0.06)]">

            {/* Tabs row */}
            <div className="border-b border-[#e8eaed] flex gap-1 h-[54px] items-center rounded-tl-[12px] rounded-tr-[12px]" role="tablist" aria-label="View tabs">
              {["Proposed Changes","Projects","Work Orders","Curb Policies","Curb Zones","Curb Objects","Feedback"].map((tab, i) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => { setActiveTab(tab); setSelectedRows(new Set()); }}
                  className={`flex flex-col gap-1 h-full items-start justify-center py-1 relative shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] focus-visible:ring-inset ${i > 2 ? "opacity-70" : ""}`}
                >
                  <div className="flex gap-1.5 items-center justify-center px-3 py-2 rounded-[8px]">
                    <p className={`font-['Inter'] font-medium leading-[20px] text-[14px] whitespace-nowrap ${activeTab === tab ? "text-[#217f9c]" : "text-[#687080]"}`}>
                      {tab}
                    </p>
                  </div>
                  {activeTab === tab && <div className="absolute bg-[#217f9c] bottom-0 h-[3px] left-0 right-0" />}
                </button>
              ))}
            </div>

            {/* Toolbar: Filters (left) | Bulk Actions (center, conditional) | Utility Actions (right) */}
            <div
              className={`border-b flex items-center gap-3 px-4 h-[68px] bg-white transition-colors duration-150 ${selectedCount > 0 ? "border-[#c8e4ed]" : "border-[#e8eaed]"}`}
              role="region"
              aria-label="Table controls"
            >
              {/* ── Left: Filters ── */}
              <div className="flex gap-2.5 items-center shrink-0 flex-wrap" role="group" aria-label="Filters">
                {/* Project group dropdown */}
                <ProjectDropdown
                  value={projectGroup}
                  onChange={(v) => { setProjectGroup(v); setScenarioItem(GM_SUB_ITEMS[0]); setSelectedRows(new Set()); }}
                />

                {/* Scenario sub-item dropdown — only for General Management */}
                {isGM && (
                  <ScenarioDropdown
                    value={scenarioItem}
                    onChange={(v) => { setScenarioItem(v); setSelectedRows(new Set()); }}
                  />
                )}

                {/* Status dropdown */}
                <div ref={statusDropdown.ref} className="relative">
                  <button
                    aria-label="Filter by status"
                    aria-haspopup="listbox"
                    aria-expanded={statusDropdown.open}
                    onClick={() => statusDropdown.setOpen((open) => !open)}
                    className="bg-white border border-[#d1d5db] shadow-[0px_1px_0.5px_rgba(23,23,28,0.1)] flex items-center gap-2 px-3 py-[7px] rounded-[8px] min-h-[36px] w-[224px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] hover:border-[#9ca3af] transition-colors"
                  >
                    <span className="flex-1 font-['Inter'] font-normal leading-5 text-[#111827] text-[14px] text-left truncate">{statusFilter}</span>
                    <img alt="" src={imgChevronDown} width={14} height={14} className={`shrink-0 transition-transform ${statusDropdown.open ? "rotate-180" : ""}`} />
                  </button>
                  {statusDropdown.open && (
                    <ul role="listbox" className="absolute left-0 top-[calc(100%+4px)] z-50 w-full bg-white border border-[#e5e7eb] rounded-[10px] shadow-[0px_8px_24px_rgba(0,0,0,0.12)] py-1.5 overflow-hidden">
                      {["All", "Unpublished", "Published"].map((option) => (
                        <li key={option} role="option" aria-selected={statusFilter === option}>
                          <button onClick={() => { setStatusFilter(option); statusDropdown.setOpen(false); setSelectedRows(new Set()); }} className={`w-full px-3.5 py-2.5 text-left font-['Inter'] text-[13px] hover:bg-[#f0f7fa] ${statusFilter === option ? "text-[#217f9c] bg-[#eaf5f9] font-medium" : "text-[#374151]"}`}>
                            {option}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* ── Center: Bulk Actions (visible only when rows are selected) ── */}
              <div className="flex-1 flex items-center">
                {selectedCount > 0 && (
                  <BulkActionBar
                    selectedCount={selectedCount}
                    selectedRows={selectedRowObjects}
                    onPublish={publishSelected}
                    onEdit={() => selectedRowObjects[0] && openEdit(selectedRowObjects[0])}
                    onViewBatch={() => setScreen("batch")}
                    onExport={() => showToast("Selected rows exported")}
                    onDelete={deleteSelected}
                    onDeleteScenario={() => {
                      setDeletedIds((prev) => {
                        const next = new Set(prev);
                        selectedRowObjects.forEach((row) => next.add(row.id));
                        return next;
                      });
                      setSelectedRows(new Set());
                      showToast("Scenario records deleted");
                    }}
                  />
                )}
              </div>

              {/* ── Right: Utility Actions (always visible, single instance) ── */}
              <div className="flex gap-2 items-center shrink-0" role="group" aria-label="Utility actions">
                <div ref={columnsDropdown.ref} className="relative">
                  <button
                    aria-label="Manage columns"
                    aria-haspopup="menu"
                    aria-expanded={columnsDropdown.open}
                    onClick={() => columnsDropdown.setOpen((open) => !open)}
                    className="bg-[#f3f4f6] border border-[#e8eaed] shadow-[0px_1px_1.5px_rgba(23,23,28,0.1),0px_1px_1px_rgba(23,23,28,0.06)] flex gap-1.5 items-center justify-center px-3 py-2 rounded-[6px] min-h-[44px] min-w-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] hover:bg-[#e9eaed] transition-colors"
                  >
                    <img alt="" src={imgEye} width={16} height={16} className="shrink-0" />
                    <span className="font-['Poppins'] font-medium leading-[20px] text-[#374151] text-[14px] whitespace-nowrap">Columns</span>
                    <img alt="" src={imgChevronDownMinor} width={14} height={14} className="shrink-0" />
                  </button>
                  {columnsDropdown.open && (
                    <div role="menu" className="absolute right-0 top-[calc(100%+6px)] z-50 w-[210px] bg-white border border-[#e5e7eb] rounded-[10px] shadow-[0px_8px_24px_rgba(0,0,0,0.12)] py-1.5">
                      {tableHeaders.map((header) => (
                        <button key={header} role="menuitemcheckbox" aria-checked={!hiddenColumns.has(header)} onClick={() => setHiddenColumns((prev) => { const next = new Set(prev); next.has(header) ? next.delete(header) : next.add(header); return next; })} className="w-full flex items-center gap-2.5 px-3.5 py-2 text-left font-['Inter'] text-[13px] text-[#374151] hover:bg-[#f9fafb]">
                          <span className={`size-4 rounded-[4px] border flex items-center justify-center ${hiddenColumns.has(header) ? "border-[#d1d5db] bg-white" : "border-[#4692a9] bg-[#4692a9]"}`}>
                            {!hiddenColumns.has(header) && <span className="text-white text-[10px] leading-none">✓</span>}
                          </span>
                          {header}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  aria-label={selectedCount > 0 ? "Reset table selection" : "Refresh table"}
                  onClick={selectedCount > 0 ? resetTableSelection : refreshTable}
                  className="bg-[#f3f4f6] border border-[#e8eaed] flex items-center justify-center rounded-[6px] size-[44px] shadow-[0px_1px_3px_0px_rgba(23,23,28,0.1),0px_1px_2px_0px_rgba(23,23,28,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] hover:bg-[#e9eaed] transition-colors"
                >
                  {selectedCount > 0 ? (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <path d="M3.25 6.5A6.5 6.5 0 1 1 2.5 10" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3.25 2.75V6.5H7" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9 5.75V9L11.25 10.25" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <img alt="" src={imgRefreshCcw01} width={18} height={18} className={refreshing ? "animate-spin" : ""} />
                  )}
                </button>
              </div>
            </div>

            {/* Table */}
            {viewMode === "list" ? (
            <div className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto">
              <table className="min-w-0 w-full table-fixed border-collapse" role="grid" aria-label="Proposed Changes table">
                <colgroup>
                  <col style={{ width: `${(60 / 1800) * 100}%` }} />
                  {visibleTableHeaders.map((header) => (
                    <col
                      key={header}
                      style={{ width: `${(tableColumnWidths[tableHeaders.indexOf(header)] / 1800) * 100}%` }}
                    />
                  ))}
                </colgroup>
                <thead>
                  <tr className="bg-[#f9fafb]">
                    <th className="border-b border-r border-[#e8eaed] px-3 py-3 h-[48px] w-[60px] text-left">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={allSelected}
                          indeterminate={someSelected}
                          onChange={toggleAll}
                          label={allSelected ? "Deselect all rows" : "Select all rows"}
                        />
                      </div>
                    </th>
                    {visibleTableHeaders.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="border-b border-r border-[#e8eaed] px-3 py-3 h-[48px] text-left last:border-r-0"
                      >
                        <button type="button" onClick={() => {
                          const keyMap: Record<string, keyof Row> = { "Policy ID": "id", Policy: "policy", Modification: "modification", "Created On": "createdOn", Status: "status", Street: "street", Side: "side", From: "from", To: "to", Source: "source" };
                          const key = keyMap[h];
                          setSort((prev) => prev?.key === key ? { key, direction: prev.direction === "asc" ? "desc" : "asc" } : { key, direction: "asc" });
                        }} className="flex gap-2 items-center w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c] rounded-[4px]">
                          <span className="min-w-0 flex-1 font-['Roboto'] font-medium leading-[20px] overflow-hidden text-[#111827] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {h}
                          </span>
                          <div className="relative shrink-0 size-[16px]">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAsendingDesending} />
                          </div>
                          <div className="relative shrink-0 size-[16px]">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings04} />
                          </div>
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRows.length === 0 && (
                    <tr>
                      <td colSpan={11} className="px-5 py-16 text-center font-['Inter'] text-[14px] text-[#9ca3af]">
                        No records found for this selection.
                      </td>
                    </tr>
                  )}
                  {tableRows.map((row, i) => {
                    const isSelected = selectedRows.has(row.id);
                    const isEven = i % 2 === 1;
                    return (
                      <tr
                        key={row.id}
                        aria-selected={isSelected}
                        className={`border-b border-[#f3f4f6] transition-colors ${isSelected ? "bg-[#ebf5f8]" : isEven ? "bg-[#f9fafb]" : "bg-white"} hover:bg-[#f0f7fa]`}
                      >
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px] w-[60px]">
                          <Checkbox
                            checked={isSelected}
                            onChange={() => toggleRow(row.id)}
                            label={`Select row ${row.id}`}
                          />
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <p className="font-['Poppins'] font-medium leading-[20px] text-[#111827] text-[14px] whitespace-nowrap">
                            {row.id}
                          </p>
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <p className="font-['Roboto'] font-normal leading-[20px] min-w-0 overflow-hidden text-[#374151] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {row.policy}
                          </p>
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <p className="font-['Roboto'] font-normal leading-[20px] min-w-0 overflow-hidden text-[#374151] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {row.modification}
                          </p>
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <p className="font-['Roboto'] font-normal leading-[20px] min-w-0 overflow-hidden text-[#374151] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {row.createdOn}
                          </p>
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <div className="flex gap-1 items-start">
                            <StatusBadge status={row.status} />
                          </div>
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <p className="font-['Roboto'] font-normal leading-[20px] overflow-hidden text-[#374151] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {row.street}
                          </p>
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <p className="font-['Roboto'] font-normal leading-[20px] overflow-hidden text-[#374151] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {row.side}
                          </p>
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <p className="font-['Roboto'] font-normal leading-[20px] min-w-0 overflow-hidden text-[#374151] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {row.from}
                          </p>
                        </td>
                        <td className="border-r border-[#f3f4f6] px-3 py-4 h-[58px]">
                          <p className="font-['Roboto'] font-normal leading-[20px] min-w-0 overflow-hidden text-[#374151] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {row.to}
                          </p>
                        </td>
                        <td className="px-3 py-4 h-[58px]">
                          <p className="font-['Roboto'] font-normal leading-[20px] min-w-0 overflow-hidden text-[#374151] text-[14px] text-ellipsis whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                            {row.source}
                          </p>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            ) : (
              <div className="flex-1 min-h-0 relative overflow-hidden bg-[#eef2f3]" aria-label="Map view">
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(#d9e1e3 1px, transparent 1px), linear-gradient(90deg,#d9e1e3 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
                <div className="absolute left-[18%] top-[14%] w-[64%] h-[58%] border-[10px] border-white/70 rotate-[-8deg] rounded-[20%] shadow-[0_0_0_2px_rgba(70,146,169,0.18)]" />
                {tableRows.slice(0, 12).map((row, index) => (
                  <button
                    key={row.id}
                    onClick={() => openEdit(row)}
                    title={row.policy}
                    className="absolute size-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#217f9c] border-4 border-white shadow-[0_4px_12px_rgba(33,127,156,0.28)] flex items-center justify-center hover:scale-110 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#217f9c]"
                    style={{ left: `${20 + ((index * 19) % 68)}%`, top: `${20 + ((index * 29) % 58)}%` }}
                  >
                    <span className="size-2 rounded-full bg-white" />
                  </button>
                ))}
              </div>
            )}

          </div>
        </main>
        )}
      </div>
      {viewBatchOpen && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-[#111827]/20" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setViewBatchOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="batch-title" className="w-[1380px] h-[660px] overflow-hidden rounded-[24px] border border-[#dfe3e8] bg-white shadow-[0px_18px_50px_rgba(23,23,28,0.18)]">
            <div className="h-[110px] flex items-center border-b border-[#e8eaed] px-10">
              <h2 id="batch-title" className="flex-1 font-['Roboto'] font-bold text-[34px] leading-10 text-[#111827]">View Batch</h2>
              <button onClick={() => setViewBatchOpen(false)} aria-label="Close batch view" className="size-10 flex items-center justify-center text-[28px] leading-none text-[#687080] hover:text-[#111827]">×</button>
            </div>

            <div className="h-[150px] flex items-center px-16">
              <div className="size-[70px] rounded-[8px] bg-[#dff3f6] text-[#217f9c] flex items-center justify-center font-['Poppins'] font-bold text-[34px] leading-none">B</div>
              <div className="ml-5">
                <p className="font-['Roboto'] font-bold text-[26px] leading-[34px] text-[#111827]">Batch B103856</p>
                <p className="mt-1 font-['Roboto'] font-normal text-[22px] leading-[28px] text-[#687080]">1 selected policy records</p>
              </div>
            </div>

            <div className="mx-10">
              <table className="w-full table-fixed border-collapse">
                <thead>
                  <tr className="h-[82px] border-b border-[#dfe3e8]">
                    {["Policy ID", "Policy", "Modification", "Status"].map((header) => (
                      <th key={header} className="px-10 text-left font-['Roboto'] font-bold text-[22px] leading-[28px] text-[#111827]">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="h-[98px] border-b border-[#dfe3e8]">
                    <td className="px-10 font-['Poppins'] font-medium text-[22px] leading-[28px] text-[#111827]">B103856</td>
                    <td className="px-10 font-['Roboto'] font-normal text-[22px] leading-[28px] text-[#111827]">Parking</td>
                    <td className="px-10 font-['Roboto'] font-normal text-[22px] leading-[28px] text-[#111827]">Addition</td>
                    <td className="px-10">
                      <span className="font-['Poppins'] font-medium text-[26px] leading-[32px] text-[#2563eb]">Unpublished</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="h-[220px] flex items-end justify-end px-16 pb-10">
              <button onClick={() => setViewBatchOpen(false)} className="h-[58px] min-w-[150px] px-7 rounded-[10px] border border-[#d1d5db] bg-white text-[#111827] font-['Poppins'] font-medium text-[22px] shadow-[0px_1px_2px_rgba(23,23,28,0.06)] hover:bg-[#f9fafb]">Close</button>
            </div>
          </div>
        </div>
      )}
      {editingRow && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111827]/25" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditingRow(null); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="edit-policy-title" className="w-[420px] rounded-[12px] border border-[#e5e7eb] bg-white shadow-[0px_20px_50px_rgba(23,23,28,0.18)] p-5">
            <h2 id="edit-policy-title" className="font-['Roboto'] font-semibold text-[18px] text-[#111827]">Edit policy {editingRow.id}</h2>
            <div className="mt-5 space-y-4">
              <label className="block font-['Inter'] text-[13px] text-[#374151]">
                Policy
                <input value={editPolicy} onChange={(event) => setEditPolicy(event.target.value)} className="mt-1.5 w-full h-[40px] rounded-[8px] border border-[#d1d5db] px-3 text-[14px] outline-none focus:ring-2 focus:ring-[#217f9c]" />
              </label>
              <label className="block font-['Inter'] text-[13px] text-[#374151]">
                Modification
                <select value={editModification} onChange={(event) => setEditModification(event.target.value)} className="mt-1.5 w-full h-[40px] rounded-[8px] border border-[#d1d5db] px-3 text-[14px] outline-none focus:ring-2 focus:ring-[#217f9c]">
                  <option>Addition</option>
                  <option>Revision</option>
                  <option>Deletion</option>
                </select>
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setEditingRow(null)} className="h-[38px] px-4 rounded-[6px] border border-[#d1d5db] bg-white font-['Poppins'] text-[13px] text-[#374151] hover:bg-[#f9fafb]">Cancel</button>
              <button onClick={saveEdit} className="h-[38px] px-4 rounded-[6px] bg-[#217f9c] font-['Poppins'] text-[13px] text-white hover:bg-[#1a6a83]">Save changes</button>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div role="status" className="fixed bottom-5 right-5 z-[90] rounded-[8px] bg-[#111827] px-4 py-3 font-['Inter'] text-[13px] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
          {toast}
        </div>
      )}
    </div>
  );
}
