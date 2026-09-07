from pathlib import Path
import json

source = Path('/home/ubuntu/upload/pasted_content_4.txt')
target = Path('/home/ubuntu/localist/client/src/lib/hyderabadKnowledge.ts')
data = json.loads(source.read_text())
header = '''// LocalLoop Milestone 1 — Hyderabad knowledge base.\n// Source: user-provided structured specification; missing and approximate fields are preserved intentionally.\nexport type HyderabadKnowledge = typeof hyderabadKnowledge;\n\nexport const hyderabadKnowledge = '''
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(header + json.dumps(data, ensure_ascii=False, indent=2) + ' as const;\n')
print(f'Wrote {target} with {len(data.get("places", []))} places')
