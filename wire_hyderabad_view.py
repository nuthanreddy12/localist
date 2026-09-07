from pathlib import Path

path = Path('/home/ubuntu/localist/client/src/pages/Home.tsx')
s = path.read_text()
if 'HyderabadKnowledgeView' not in s:
    s = s.replace('import { toast } from "sonner";', 'import { toast } from "sonner";\nimport HyderabadKnowledgeView from "@/pages/HyderabadKnowledgeView";')
s = s.replace('type View = "home" | "explore" | "detail" | "ask" | "chat" | "urgent" | "errand" | "planner" | "business" | "guide" | "login" | "dashboard";', 'type View = "home" | "explore" | "knowledge" | "detail" | "ask" | "chat" | "urgent" | "errand" | "planner" | "business" | "guide" | "login" | "dashboard";')
s = s.replace('[["explore", "Explore"], ["planner", "AI Planner"]', '[["explore", "Explore"], ["knowledge", "Hyderabad KB"], ["planner", "AI Planner"]')
s = s.replace('Explore destinations <ArrowUpRight size={16} />', 'Explore Hyderabad knowledge <ArrowUpRight size={16} />', 1)
s = s.replace('onClick={() => setView("explore")} className="flex items-center gap-2 rounded-full bg-[#1d2522]', 'onClick={() => setView("knowledge")} className="flex items-center gap-2 rounded-full bg-[#1d2522]', 1)
s = s.replace('if (view === "explore") return <ExploreView setView={setView} setSelected={setSelected} />;', 'if (view === "knowledge") return <HyderabadKnowledgeView setView={setView} />; if (view === "explore") return <ExploreView setView={setView} setSelected={setSelected} />;')
path.write_text(s)
print('wired Hyderabad view')
