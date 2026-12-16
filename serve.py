"""Local server for editing the Stay marks (booked / archived / erased).

    python serve.py          ->  open http://localhost:8000

While you use the app on localhost every change is written to stay-state.json.
Then run  python build/build.py  - it embeds that file into index.html, commits and pushes it,
so the published site shows the same marks.
"""
import http.server, json, pathlib, re, sys

R = pathlib.Path(__file__).resolve().parent
STATE = R / 'stay-state.json'
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(R), **k)

    def do_GET(self):
        if self.path.split('?')[0] in ('/', '/index.html'):
            html = (R / 'index.html').read_text(encoding='utf-8')
            cur = STATE.read_text(encoding='utf-8') if STATE.exists() else '{}'
            html = re.sub(r'window\.STAY_BASE=.*?;\n', lambda m: 'window.STAY_BASE=' + json.dumps(json.loads(cur), ensure_ascii=False) + ';\n', html, count=1)
            b = html.encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(b)))
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            self.wfile.write(b)
            return
        super().do_GET()

    def do_POST(self):
        if self.path != '/api/stay':
            self.send_error(404)
            return
        try:
            data = json.loads(self.rfile.read(int(self.headers.get('Content-Length', 0))))
            assert isinstance(data, dict)
            STATE.write_text(json.dumps(data, ensure_ascii=False, indent=1, sort_keys=True) + '\n', encoding='utf-8')
            self.send_response(204)
            self.end_headers()
        except Exception:
            self.send_error(400)


if __name__ == '__main__':
    print(f'http://localhost:{PORT}  (changes are saved to stay-state.json; then run build/build.py)')
    http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
