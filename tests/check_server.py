"""Check Plata's online-hosting guards: the public address, the access code and the daily AI limit.

It starts the server on this computer with a pretend public address, sends requests to it,
and never calls OpenRouter (the API key is left unset, so allowed AI calls stop at "no key").
Run: python3 tests/check_server.py
"""
import http.client
import json
import sys
import threading
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from server import MAX_CODE_FAILURES, PlataServer  # noqa: E402

HOST = "plata-test.onrender.com"
CODE = "dinner-2026"
results = []


def check(name, condition):
    results.append(condition)
    print(f"{'PASS' if condition else 'FAIL'}  {name}")


def start(**options):
    server = PlataServer(0, "", "test-model", bind="127.0.0.1", **options)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def request(server, method, path, host=HOST, origin=None, code=None, body=None, client=None):
    connection = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=10)
    headers = {"Host": host}
    if origin:
        headers["Origin"] = origin
    if code is not None:
        headers["X-Plata-Code"] = code
    if client:
        headers["X-Forwarded-For"] = client
    if body is not None:
        headers["Content-Type"] = "application/json"
    connection.request(method, path, body=json.dumps(body) if body is not None else None, headers=headers)
    response = connection.getresponse()
    data = response.read()
    connection.close()
    try:
        data = json.loads(data)
    except ValueError:
        pass
    return response.status, data


CHAT = {"messages": [{"role": "user", "content": "Who owes me?"}], "context": {"profile": {}, "current_bill": None, "receipts": []}}

online = start(public_hosts=[HOST], access_code=CODE, daily_limit=3)

status, page = request(online, "GET", "/")
check("serves the app at its public address", status == 200 and b"<!doctype html>" in page[:200].lower())
check("refuses an unknown address", request(online, "GET", "/", host="evil.example.com")[0] == 403)
check("refuses another website calling the API", request(online, "POST", "/api/assistant", origin="https://evil.example.com", code=CODE, body=CHAT)[0] == 403)
check("refuses plain http as the origin of the public address", request(online, "POST", "/api/assistant", origin=f"http://{HOST}", code=CODE, body=CHAT)[0] == 403)

status, info = request(online, "GET", "/api/status")
check("status says a code is required", status == 200 and info == {"code_required": True, "code_ok": False})
status, info = request(online, "GET", "/api/status", code=CODE)
check("status accepts the right code", info.get("code_ok") is True)

status, data = request(online, "POST", "/api/assistant", origin=f"https://{HOST}", body=CHAT, client="10.0.0.1")
check("AI call without a code is refused (401)", status == 401 and data.get("code_required") is True)
check("AI call with a wrong code is refused (401)", request(online, "POST", "/api/assistant", code="guess", body=CHAT, client="10.0.0.1")[0] == 401)

status, data = request(online, "POST", "/api/assistant", origin=f"https://{HOST}", code=CODE, body=CHAT, client="10.0.0.2")
check("AI call with the right code gets past the gate (stops at the missing key)", status == 503 and "OPENROUTER_API_KEY" in data.get("error", ""))
request(online, "POST", "/api/assistant", code=CODE, body=CHAT, client="10.0.0.2")
request(online, "POST", "/api/assistant", code=CODE, body=CHAT, client="10.0.0.2")
status, data = request(online, "POST", "/api/assistant", code=CODE, body=CHAT, client="10.0.0.2")
check("fourth AI call is refused by the daily limit of 3 (429)", status == 429 and "today" in data.get("error", ""))

for _ in range(MAX_CODE_FAILURES):
    request(online, "POST", "/api/assistant", code="wrong", body=CHAT, client="10.0.0.9")
status, data = request(online, "POST", "/api/assistant", code=CODE, body=CHAT, client="10.0.0.9")
check(f"after {MAX_CODE_FAILURES} wrong codes even the right code is paused for that client (429)", status == 429)
check("other clients are not affected by that pause", request(online, "GET", "/api/status", code=CODE, client="10.0.0.3")[1].get("code_ok") is True)
online.shutdown()

local = start()
port = local.server_port
check("on this Mac, no code is needed", request(local, "GET", "/api/status", host=f"127.0.0.1:{port}")[1] == {"code_required": False, "code_ok": True})
status, data = request(local, "POST", "/api/assistant", host=f"127.0.0.1:{port}", body=CHAT)
check("on this Mac, AI calls go straight through (stop at the missing key)", status == 503)
check("on this Mac, the public address is refused", request(local, "GET", "/", host=HOST)[0] == 403)
local.shutdown()

print(f"\n{sum(results)} of {len(results)} checks passed.")
sys.exit(0 if all(results) else 1)
