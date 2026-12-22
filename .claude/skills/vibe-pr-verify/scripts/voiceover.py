import json, subprocess, sys, time

KEY = "storybook-playground-v1"
TARGETS = {"prod": "https://vibe.monday.com/playground/", "local": "http://localhost:7008/?path=/story/playground--playground"}
DOC = "(function(){var f=[...document.querySelectorAll('iframe')].find(i=>i.src.includes('iframe.html'));return f?f.contentDocument:document;})()"
FIND = "(function(d,id){var e=d.getElementById(id);if(!e)return null;if(e.getAttribute('tabindex')!==null&&e.tabIndex>=0)return e;return e.querySelector('[tabindex=\"0\"],button,a[href],input')||e;})"
FOCUSED = "(function(a){if(!a)return '(none)';var o=a.closest('[id]');return (o&&o.id)||a.tagName.toLowerCase();})"
KEYS = {"tab": 48, "return": 36, "space": 49, "escape": 53}
USAGE = """usage: voiceover.py <Safari|"Google Chrome"> <prod|local|url> <snippet.jsx> <cases.json> <out.json>
cases.json: [{"name": "Save", "from": "probe-start", "keys": ["tab"], "result": "optional JS using d"}]
The snippet must render a focusable element with id="probe-start". VoiceOver must already be running."""


def osa(script):
    r = subprocess.run(["osascript", "-e", script], capture_output=True, text=True)
    return (r.stdout or r.stderr).strip()


def js(browser, code):
    code = code.replace("\\", "\\\\").replace('"', '\\"')
    if browser == "Safari":
        return osa(f'tell application "Safari" to do JavaScript "{code}" in front document')
    return osa(f'tell application "Google Chrome" to execute active tab of front window javascript "{code}"')


def phrases_for(seconds):
    seen, out, t0 = set(), [], time.time()
    while time.time() - t0 < seconds:
        p = osa('tell application "VoiceOver" to get content of last phrase')
        if p and p not in seen:
            seen.add(p)
            out.append(p)
        time.sleep(0.2)
    return out


def run_case(browser, case):
    js(browser, f"var d={DOC}; {FIND}(d,'{case.get('from', 'probe-start')}').focus(); 'ok'")
    time.sleep(1.5)
    heard = []
    for k in case.get("keys", ["tab"]):
        osa(f'tell application "System Events" to key code {KEYS[k]}')
        heard += phrases_for(case.get("listen", 4))
    row = {"case": case["name"], "focused": js(browser, f"var d={DOC}; {FOCUSED}(d.activeElement)"), "voiceover": heard}
    if case.get("result"):
        row["result"] = js(browser, f"var d={DOC}; String({case['result']})")
    return row


def main():
    if len(sys.argv) != 6:
        sys.exit(USAGE)
    browser, target, snippet, cases_file, out = sys.argv[1:6]
    if subprocess.run(["pgrep", "-x", "VoiceOver"], capture_output=True).returncode != 0:
        sys.exit("VoiceOver is not running. Ask the user, then they start it (Cmd+F5).")
    cases = json.load(open(cases_file))
    url = TARGETS.get(target, target)
    payload = json.dumps({"jsx": open(snippet).read(), "css": ""})
    if browser == "Safari":
        osa(f'tell application "Safari" to make new document with properties {{URL:"{url}"}}')
    else:
        osa(f'tell application "Google Chrome" to make new window\ntell application "Google Chrome" to set URL of active tab of front window to "{url}"')
    time.sleep(6)
    js(browser, f"localStorage.setItem({json.dumps(KEY)}, {json.dumps(payload)}); location.reload(); 'ok'")
    time.sleep(10)
    osa(f'tell application "{browser}" to activate')
    run_case(browser, {"name": "warmup", "keys": ["tab"], "listen": 2})
    results = [run_case(browser, c) for c in cases]
    osa('tell application "Safari" to close front document' if browser == "Safari" else 'tell application "Google Chrome" to close front window')
    report = {"browser": browser, "target": target, "results": results}
    json.dump(report, open(out, "w"), indent=2)
    for r in results:
        print(f"{r['case']} | focus={r['focused']} | {' / '.join(r['voiceover'])}" + (f" | {r['result']}" if "result" in r else ""))


if __name__ == "__main__":
    main()
