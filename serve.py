import http.server, socketserver

PORT = 3020
h = http.server.SimpleHTTPRequestHandler
h.extensions_map.update({".es": "text/javascript", ".js": "text/javascript", ".woff2": "font/woff2"})

class Handler(h):
    protocol_version = "HTTP/1.1"
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def log_message(self, fmt, *a):
        if "404" in (fmt % a):
            super().log_message(fmt, *a)

class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True

with Server(("127.0.0.1", PORT), Handler) as httpd:
    print(f"http://localhost:{PORT}")
    httpd.serve_forever()
