import { useMemo, useRef, useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Undo2,
  Redo2,
  RotateCcw,
  Download,
  Paintbrush,
  Eraser,
  Sparkles,
  Palette as PaletteIcon,
} from 'lucide-react';
import { coloringTemplates } from '@/data/coloringTemplates';

type FillMap = Record<string, string>;

const PALETTE: string[] = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e',
  '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#78350f',
  '#000000', '#ffffff', '#94a3b8', '#fde68a', '#fecaca', '#bbf7d0',
];

const DEFAULT_STROKE = '#1f2937';

const ColoringPage = () => {
  const [templateId, setTemplateId] = useState(coloringTemplates[0].id);
  const template = useMemo(
    () => coloringTemplates.find(t => t.id === templateId)!,
    [templateId]
  );

  const [color, setColor] = useState<string>('#f59e0b');
  const [customColor, setCustomColor] = useState<string>('#ff8ac2');
  const [tool, setTool] = useState<'fill' | 'erase'>('fill');
  const [fills, setFills] = useState<FillMap>({});
  const [history, setHistory] = useState<FillMap[]>([{}]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [showFact, setShowFact] = useState(true);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // reset state when template changes
  useEffect(() => {
    setFills({});
    setHistory([{}]);
    setHistoryIndex(0);
    setShowFact(true);
  }, [templateId]);

  const commit = useCallback(
    (next: FillMap) => {
      const trimmed = history.slice(0, historyIndex + 1);
      trimmed.push(next);
      setHistory(trimmed);
      setHistoryIndex(trimmed.length - 1);
      setFills(next);
    },
    [history, historyIndex]
  );

  const handleRegionClick = (id: string) => {
    const next = { ...fills };
    if (tool === 'erase') delete next[id];
    else next[id] = color;
    commit(next);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const i = historyIndex - 1;
      setHistoryIndex(i);
      setFills(history[i]);
    }
  };
  const redo = () => {
    if (historyIndex < history.length - 1) {
      const i = historyIndex + 1;
      setHistoryIndex(i);
      setFills(history[i]);
    }
  };
  const reset = () => commit({});

  const download = async () => {
    const svg = svgRef.current;
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    // white bg for downloaded image
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('x', '0'); bg.setAttribute('y', '0');
    bg.setAttribute('width', '100%'); bg.setAttribute('height', '100%');
    bg.setAttribute('fill', '#ffffff');
    clone.insertBefore(bg, clone.firstChild);
    const data = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([data], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = 2;
      canvas.width = (svg.viewBox.baseVal.width || 400) * scale;
      canvas.height = (svg.viewBox.baseVal.height || 400) * scale;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(png => {
        if (!png) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(png);
        a.download = `${template.id}-تلوين.png`;
        a.click();
        URL.revokeObjectURL(a.href);
      });
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-br from-sky-100 via-rose-50 to-amber-50">
      <Helmet>
        <title>لوّن وتعلّم — رياحين</title>
        <meta name="description" content="صفحة تلوين تفاعلية للأطفال: مسجد، فانوس، مصحف، الكعبة، أركان الإسلام والمزيد." />
      </Helmet>

      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-white/50 border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>الرجوع</span>
          </Link>
          <div className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-md"
              style={{
                background:
                  'linear-gradient(135deg, #ff5f6d 0%, #ffc371 25%, #47b881 55%, #4d96ff 85%, #b57bff 100%)',
              }}
            >
              <PaletteIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 leading-tight">لوّن وتعلّم</h1>
              <p className="text-[11px] text-slate-500 leading-tight">اختر لونًا ثم انقر على الرسمة</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-6 grid lg:grid-cols-[280px_1fr_240px] gap-4">
        {/* ============ Templates rail ============ */}
        <aside className="lg:order-1 order-2">
          <div className="rounded-[28px] p-4 bg-white/60 backdrop-blur-xl border border-white/70 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.2)]">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h2 className="text-sm font-extrabold text-slate-700">اختر الرسمة</h2>
            </div>
            <div className="grid grid-cols-3 lg:grid-cols-2 gap-2">
              {coloringTemplates.map(t => {
                const active = t.id === templateId;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTemplateId(t.id)}
                    className={`group relative rounded-2xl p-2 border transition-all overflow-hidden ${
                      active
                        ? 'border-transparent bg-gradient-to-br from-pink-400 via-amber-300 to-emerald-300 shadow-lg scale-[1.02]'
                        : 'border-white/70 bg-white/70 hover:bg-white'
                    }`}
                    aria-label={t.name}
                  >
                    <svg viewBox={t.viewBox || '0 0 400 400'} className="w-full aspect-square">
                      {t.regions.map(r => (
                        <path
                          key={r.id}
                          d={r.d}
                          fill="#f8fafc"
                          stroke={DEFAULT_STROKE}
                          strokeWidth={4}
                          strokeLinejoin="round"
                          fillRule="evenodd"
                        />
                      ))}
                    </svg>
                    <div className={`mt-1 text-[11px] font-bold text-center ${active ? 'text-white' : 'text-slate-700'}`}>
                      {t.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* ============ Canvas ============ */}
        <section className="lg:order-2 order-1">
          <div className="rounded-[32px] p-3 sm:p-5 bg-white/70 backdrop-blur-2xl border border-white/80 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.25)]">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-1.5 rounded-full bg-white/80 p-1 shadow-inner border border-white">
                <ToolBtn active={tool === 'fill'} onClick={() => setTool('fill')} label="تلوين">
                  <Paintbrush className="w-4 h-4" />
                </ToolBtn>
                <ToolBtn active={tool === 'erase'} onClick={() => setTool('erase')} label="ممحاة">
                  <Eraser className="w-4 h-4" />
                </ToolBtn>
              </div>
              <div className="flex items-center gap-1.5">
                <IconBtn onClick={undo} disabled={historyIndex === 0} label="تراجع">
                  <Undo2 className="w-4 h-4" />
                </IconBtn>
                <IconBtn onClick={redo} disabled={historyIndex >= history.length - 1} label="إعادة">
                  <Redo2 className="w-4 h-4" />
                </IconBtn>
                <IconBtn onClick={reset} label="مسح الكل">
                  <RotateCcw className="w-4 h-4" />
                </IconBtn>
                <button
                  onClick={download}
                  className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-white shadow-md hover:scale-105 active:scale-95 transition-transform"
                  style={{
                    background:
                      'linear-gradient(135deg, #4d96ff 0%, #47b881 60%, #ffc371 100%)',
                  }}
                >
                  <Download className="w-4 h-4" />
                  <span>حفظ</span>
                </button>
              </div>
            </div>

            {/* Canvas surface */}
            <div className="relative rounded-3xl overflow-hidden bg-white shadow-inner border border-slate-100">
              <div
                className="absolute inset-0 pointer-events-none opacity-60"
                style={{
                  background:
                    'radial-gradient(1200px 400px at 50% -10%, rgba(255,192,203,0.35), transparent), radial-gradient(800px 300px at 100% 100%, rgba(173,216,230,0.35), transparent)',
                }}
              />
              <svg
                ref={svgRef}
                viewBox={template.viewBox || '0 0 400 400'}
                className="relative w-full max-h-[62vh] aspect-square touch-manipulation"
                style={{ cursor: tool === 'erase' ? 'cell' : 'crosshair' }}
              >
                {template.regions.map(r => (
                  <path
                    key={r.id}
                    d={r.d}
                    fill={fills[r.id] ?? r.defaultFill ?? '#ffffff'}
                    stroke={DEFAULT_STROKE}
                    strokeWidth={3}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    fillRule="evenodd"
                    onClick={() => handleRegionClick(r.id)}
                    className="transition-colors duration-150 hover:opacity-90"
                  />
                ))}
              </svg>
            </div>

            {showFact && (
              <button
                onClick={() => setShowFact(false)}
                className="mt-3 w-full text-right rounded-2xl px-4 py-3 bg-gradient-to-l from-amber-100 via-rose-100 to-sky-100 border border-white shadow-sm"
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span className="text-[11px] font-bold text-amber-700">هل تعلم؟</span>
                </div>
                <p className="text-sm font-semibold text-slate-700 leading-relaxed">{template.fact}</p>
              </button>
            )}
          </div>
        </section>

        {/* ============ Palette ============ */}
        <aside className="lg:order-3 order-3">
          <div className="rounded-[28px] p-4 bg-white/60 backdrop-blur-xl border border-white/70 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.2)] lg:sticky lg:top-24">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-6 h-6 rounded-full ring-2 ring-white shadow-md"
                style={{ backgroundColor: color }}
              />
              <h2 className="text-sm font-extrabold text-slate-700">الألوان</h2>
            </div>

            <div className="grid grid-cols-6 lg:grid-cols-4 gap-2">
              {PALETTE.map(c => {
                const active = c === color;
                return (
                  <button
                    key={c}
                    onClick={() => { setColor(c); setTool('fill'); }}
                    aria-label={c}
                    className={`relative aspect-square rounded-2xl transition-transform hover:scale-110 ${
                      active ? 'scale-110 ring-2 ring-offset-2 ring-slate-800' : 'ring-1 ring-slate-200'
                    }`}
                    style={{
                      backgroundColor: c,
                      boxShadow: active
                        ? `0 6px 20px -6px ${c}`
                        : '0 2px 6px -2px rgba(0,0,0,0.15)',
                    }}
                  />
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-white bg-white/80 p-3">
              <label className="flex items-center justify-between gap-2 text-xs font-bold text-slate-600">
                <span>لون مخصص</span>
                <input
                  type="color"
                  value={customColor}
                  onChange={e => { setCustomColor(e.target.value); setColor(e.target.value); setTool('fill'); }}
                  className="w-10 h-8 rounded-lg cursor-pointer border border-slate-200"
                />
              </label>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-slate-500 text-center">
              نصيحة: انقر على أي جزء من الرسمة لتلوينه بلونك المختار. استخدم الممحاة لإزالة اللون.
            </p>
          </div>
        </aside>
      </main>

      <footer className="text-center py-6 text-xs text-slate-500">صُنع بحب لأطفال رياحين</footer>
    </div>
  );
};

const ToolBtn = ({
  active, onClick, children, label,
}: { active: boolean; onClick: () => void; children: React.ReactNode; label: string }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
      active
        ? 'bg-slate-800 text-white shadow-md'
        : 'text-slate-600 hover:bg-white'
    }`}
  >
    {children}
    <span className="hidden sm:inline">{label}</span>
  </button>
);

const IconBtn = ({
  onClick, children, disabled, label,
}: { onClick: () => void; children: React.ReactNode; disabled?: boolean; label: string }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    title={label}
    className="w-9 h-9 rounded-full bg-white/80 border border-white text-slate-700 shadow-sm hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
  >
    {children}
  </button>
);

export default ColoringPage;
