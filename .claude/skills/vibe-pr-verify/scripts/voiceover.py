import json, subprocess, sys, time

KEY = "storybook-playground-v1"
TARGETS = {"prod": "https://vibe.monday.com/playground/", "local": "http://localhost:7008/?path=/story/playground--playground"}
DOC = "(function(){var f=[...document.querySelectorAll('iframe')].find(i=>i.src.includes('iframe.html'));return f?f.contentDocument:document;})()"
FIND = "(function(d,id){var e=d.getElementById(id);if(!e)return null;if(e.getAttribute('tabindex')!==null&&e.tabIndex>=0)return e;return e.querySelector('[tabindex=\"0\"],button,a[href],input')||e;})"
FOCUSED = "(function(a){if(!a)return '(none)';var o=a.closest('[id]');return (o&&o.id)||a.tagName.toLowerCase();})"
KEYS = {"tab": 48, "return": 36, "space": 49, "escape": 53, "left": 123, "right": 124, "down": 125, "up": 126}
USAGE = """usage: voiceover.py <Safari|"Google Chrome"> <prod|local|url> <snippet.jsx> <cases.json> <out.json>
cases.json: [{"name": "Save", "from": "probe-start", "keys": ["tab"], "result": "optional JS using d"}]
keys: tab, return, space, escape, left, right, down, up
The snippet must render a focusable element with id="probe-start". VoiceOver must already be running."""


def osa(script):
    r = subprocess.run(["osascript", "-e", script], capture_output=True, text=True)
    return (r.stdout or r.stderr).strip()


def js(browser, win, code):
    code = code.replace("\\", "\\\\").replace('"', '\\"')
    if browser == "Safari":
        return osa(f'tell application "Safari" to do JavaScript "{code}" in current tab of window id {win}')
    return osa(f'tell application "Google Chrome" to execute active tab of window id {win} javascript "{code}"')


def open_window(browser, url):
    if browser == "Safari":
        script = f'tell application "Safari"\nmake new document with properties {{URL:"{url}"}}\nreturn id of front window\nend tell'
    else:
        script = f'tell application "Google Chrome"\nset w to make new window\nset URL of active tab of w to "{url}"\nreturn id of w\nend tell'
    win = osa(script)
    if not win.isdigit():
        sys.exit(f"could not open a {browser} window: {win}")
    return int(win)


def close_window(browser, win):
    osa(f'tell application "{browser}" to close window id {win}')


def check_keys(cases):
    for case in cases:
        unknown = [k for k in case.get("keys", ["tab"]) if k not in KEYS]
        if unknown:
            sys.exit(f"case {case.get('name')!r}: unknown key {', '.join(unknown)}; known keys: {', '.join(KEYS)}")


def phrases_for(seconds):
    seen, out, t0 = set(), [], time.time()
    while time.time() - t0 < seconds:
        p = osa('tell application "VoiceOver" to get content of last phrase')
        if p and p not in seen:
            seen.add(p)
            out.append(p)
        time.sleep(0.2)
    return out


def run_case(browser, win, case):
    js(browser, win, f"var d={DOC}; {FIND}(d,'{case.get('from', 'probe-start')}').focus(); 'ok'")
    time.sleep(1.5)
    heard = []
    for k in case.get("keys", ["tab"]):
        osa(f'tell application "System Events" to key code {KEYS[k]}')
        heard += phrases_for(case.get("listen", 4))
    row = {"case": case["name"], "focused": js(browser, win, f"var d={DOC}; {FOCUSED}(d.activeElement)"), "voiceover": heard}
    if case.get("result"):
        row["result"] = js(browser, win, f"var d={DOC}; String({case['result']})")
    return row


def main():
    if len(sys.argv) != 6:
        sys.exit(USAGE)
    browser, target, snippet, cases_file, out = sys.argv[1:6]
    cases = json.load(open(cases_file))
    check_keys(cases)
    if subprocess.run(["pgrep", "-x", "VoiceOver"], capture_output=True).returncode != 0:
        sys.exit("VoiceOver is not running. Ask the user, then they start it (Cmd+F5).")
    url = TARGETS.get(target, target)
    payload = json.dumps({"jsx": open(snippet).read(), "css": ""})
    win = open_window(browser, url)
    try:
        time.sleep(6)
        js(browser, win, f"localStorage.setItem({json.dumps(KEY)}, {json.dumps(payload)}); location.reload(); 'ok'")
        time.sleep(10)
        osa(f'tell application "{browser}"\nset index of window id {win} to 1\nactivate\nend tell')
        run_case(browser, win, {"name": "warmup", "keys": ["tab"], "listen": 2})
        results = [run_case(browser, win, c) for c in cases]
    finally:
        close_window(browser, win)
    report = {"browser": browser, "target": target, "results": results}
    json.dump(report, open(out, "w"), indent=2)
    for r in results:
        print(f"{r['case']} | focus={r['focused']} | {' / '.join(r['voiceover'])}" + (f" | {r['result']}" if "result" in r else ""))


if __name__ == "__main__":
    main()
