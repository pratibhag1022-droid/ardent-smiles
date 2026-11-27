import json

log_path = r'C:\Users\gopal\.gemini\antigravity\brain\d527da2b-fe27-4a0a-93ad-3cbb44701890\.system_generated\logs\transcript.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        data = json.loads(line)
        print(f"Line {i}: type={data.get('type')}, source={data.get('source')}")
        if 'content' in data:
            print("  content:", str(data['content'])[:300])
        if 'tool_calls' in data:
            print("  tool_calls:", str(data['tool_calls'])[:300])
