import { useState } from 'react';

const ICONS = {
  file: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M10 13l-2 2 2 2M14 13l2 2-2 2',
  wrap: 'M3 6h18M3 12h15a3 3 0 0 1 0 6h-4M16 16l-2 2 2 2M3 18h7',
  download: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  check: 'M4 12l5 5L20 6',
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Action({ label, icon, onClick, pressed }) {
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick}
      className="grid size-6 cursor-pointer place-items-center rounded-md text-muted hover:bg-white/10 hover:text-foreground aria-pressed:text-foreground">
      <Icon name={icon} />
    </button>
  );
}

function download(value, filename) {
  const url = URL.createObjectURL(new Blob([value], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function CodeEditor({ label, filename, value, onChange }) {
  const [wrap, setWrap] = useState(true);
  const [copied, setCopied] = useState(false);
  const flow = wrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre';

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-[#111113] text-foreground font-mono text-xs leading-5">
      <div className="flex items-center justify-between gap-3 border-b border-border py-1.5 pl-3 pr-2">
        <span className="flex items-center gap-2 text-muted"><Icon name="file" />{filename}</span>
        <span className="flex gap-1">
          <Action label="Wrap lines" icon="wrap" pressed={wrap} onClick={() => setWrap(!wrap)} />
          <Action label="Download" icon="download" onClick={() => download(value, filename)} />
          <Action label="Copy" icon={copied ? 'check' : 'copy'} onClick={copy} />
        </span>
      </div>
      <div className="code-scroll max-h-80 overflow-auto">
        <div className={`relative py-2 ${wrap ? 'w-full' : 'w-max min-w-full'}`}>
          {value.split('\n').map((line, index) => (
            <div key={index} className="flex" aria-hidden="true">
              <span className="w-10 shrink-0 select-none pr-2 text-right text-muted/60">{index + 1}</span>
              <span className={`invisible min-w-0 flex-1 px-2 ${flow}`}>{line || ' '}</span>
            </div>
          ))}
          <textarea aria-label={label} spellCheck={false} wrap={wrap ? 'soft' : 'off'} value={value}
            onChange={(event) => onChange(event.target.value)}
            className={`absolute inset-y-0 left-10 right-0 resize-none overflow-hidden bg-transparent text-blue-300 caret-zinc-200 px-2 py-2 outline-none ${flow}`} />
        </div>
      </div>
    </div>
  );
}
