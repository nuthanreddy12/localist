from pathlib import Path
import re

path = Path('/home/ubuntu/localist/client/src/pages/Home.tsx')
source = path.read_text()
replacement = r'''function PlannerView() {
  const [building, setBuilding] = useState(false);
  const [built, setBuilt] = useState(false);
  const [days, setDays] = useState('2 days');

  const build = () => {
    setBuilding(true);
    setBuilt(false);
    window.setTimeout(() => {
      setBuilding(false);
      setBuilt(true);
    }, 1600);
  };

  return (
    <main className="py-10 md:py-14">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <SectionLabel>AI trip planner / explainable by design</SectionLabel>
            <h1 className="font-display text-5xl leading-[.93] tracking-[-.05em] md:text-6xl">Tell AI how<br /><span className="text-[#c47c20]">you want to travel.</span></h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#68716a]">Localist turns verified local knowledge into a route with reasons. No black box — every recommendation tells you why it belongs.</p>
            <div className="mt-7 space-y-4 rounded-[22px] border border-[#ded8cc] bg-[#fbf9f4] p-5 shadow-field">
              <label className="block text-xs font-bold">Destination<input className="mt-2 w-full rounded-xl border border-[#ded8cc] bg-[#f5f0e8] p-3 text-sm outline-none" defaultValue="Hyderabad" /></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-bold">Trip length<select value={days} onChange={e => setDays(e.target.value)} className="mt-2 w-full rounded-xl border border-[#ded8cc] bg-[#f5f0e8] p-3 text-sm outline-none"><option>2 days</option><option>3 days</option><option>5 days</option></select></label>
                <label className="block text-xs font-bold">Budget<input className="mt-2 w-full rounded-xl border border-[#ded8cc] bg-[#f5f0e8] p-3 text-sm outline-none" defaultValue="₹5,000" /></label>
              </div>
              <div className="flex flex-wrap gap-2"><button className="rounded-full bg-[#e7ece6] px-3 py-2 text-[11px] font-bold text-[#397c70]">Nature ×</button><button className="rounded-full bg-[#e7ece6] px-3 py-2 text-[11px] font-bold text-[#397c70]">Hidden places ×</button><button className="rounded-full bg-[#e7ece6] px-3 py-2 text-[11px] font-bold text-[#397c70]">Local food ×</button></div>
              <button onClick={build} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#e9a23b] py-3.5 text-sm font-bold text-[#1d2522]">{building ? 'Analyzing local knowledge...' : built ? 'Regenerate my trip' : 'Build my trip'} <Sparkles size={16} /></button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[26px] bg-[#1d2522] p-6 text-[#fffaf1] shadow-ink md:p-8">
            <div className="absolute inset-0 map-lines opacity-20" />
            <div className="relative">
              <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#a9cec5]">AI route canvas</p><p className="mt-2 font-display text-3xl">{built ? 'Hyderabad, unrushed.' : 'Your trip takes shape here.'}</p></div><span className="grid h-11 w-11 place-items-center rounded-full bg-[#e9a23b] text-[#1d2522]"><Bot size={20} /></span></div>
              {building ? <div className="mt-20 space-y-4 text-center"><div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-[#ffffff]/10 border-t-[#e9a23b]" /><p className="text-sm text-[#a9cec5]">Checking verified destinations<br />and optimizing travel time...</p></div> : built ? <div className="mt-9 space-y-3">{[["8:00 AM", "Breakfast at a local café", "₹180 · 1.2 km · 4 local checks"], ["9:30 AM", "Hidden Waterfall", "₹350 · 28 min · 8 local checks"], ["2:00 PM", "Golconda Afterglow", "₹120 · 18 min · 14 local checks"], ["7:00 PM", "Old City Food Street", "₹500 · 12 min · 11 local checks"]].map((x, i) => <div key={x[0]} className="relative flex gap-4 rounded-2xl border border-[#ffffff]/10 bg-[#ffffff]/[.06] p-4"><div className="w-16 shrink-0 text-[10px] font-bold uppercase tracking-[.12em] text-[#e9a23b]">{x[0]}</div><div><p className="text-sm font-bold">{x[1]}</p><p className="mt-1 text-[11px] text-[#aebbb3]">{x[2]}</p><p className="mt-2 flex items-center gap-1 text-[10px] text-[#a9cec5]"><Sparkles size={11} /> Why AI chose this: fits your pace and has fresh local evidence.</p></div>{i < 3 && <span className="absolute bottom-[-12px] left-8 h-3 border-l border-dashed border-[#e9a23b]" />}</div>)}</div> : <div className="relative mt-12 min-h-[300px]"><div className="absolute left-[10%] top-[18%] h-24 w-24 rounded-full bg-[#e9a23b]/20 blur-xl" /><div className="absolute right-[14%] top-[34%] h-32 w-32 rounded-full bg-[#4b9b8d]/20 blur-xl" /><div className="absolute left-[17%] top-[28%] flex items-center gap-2 text-xs font-bold"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#e9a23b] text-[#1d2522]"><MapPin size={15} /></span>Local data</div><div className="absolute right-[11%] top-[49%] flex items-center gap-2 text-xs font-bold"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#397c70] text-[#fffaf1]"><ShieldCheck size={15} /></span>Verified places</div><div className="absolute bottom-[15%] left-[34%] flex items-center gap-2 text-xs font-bold"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#fbf9f4] text-[#1d2522]"><Sparkles size={15} /></span>AI itinerary</div><svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 300" fill="none"><path d="M100 100 C180 60 250 190 390 150" stroke="#e9a23b" strokeDasharray="5 8" strokeWidth="2" opacity=".7" /></svg></div>}
              <div className="mt-8 flex items-center gap-2 border-t border-[#ffffff]/10 pt-4 text-[11px] text-[#a9b8ae]"><ShieldCheck size={14} className="text-[#a9cec5]" /> {built ? 'Every pick includes a local reason, source count, and estimated cost.' : 'Built from local contributions, not scraped lists.'}</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

'''
updated = re.sub(r'function PlannerView\(\).*?\nfunction BusinessView', replacement + 'function BusinessView', source, count=1, flags=re.S)
if updated == source:
    raise SystemExit('PlannerView block not found')
path.write_text(updated)
print('planner replaced')
