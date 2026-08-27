#!/usr/bin/env python3
"""Dev server for AXIS Engineering — serves with no-cache headers on 0.0.0.0:8080."""
import http.server

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

if __name__ == "__main__":
    server_address = ("0.0.0.0", 8080)
    httpd = http.server.ThreadingHTTPServer(server_address, NoCacheHandler)
    print("Serving AXIS Engineering on http://0.0.0.0:8080")
    httpd.serve_forever()
