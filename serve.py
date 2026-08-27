#!/usr/bin/env python3
"""Dev server for Ingenia Engineering Academy — serves on 0.0.0.0:8080 with no-cache headers."""
import http.server
import sys

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, must-revalidate")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    server_address = ("0.0.0.0", port)
    print(f"Ingenia Engineering Academy dev server running at http://0.0.0.0:{port}/")
    http.server.ThreadingHTTPServer(server_address, NoCacheHandler).serve_forever()
