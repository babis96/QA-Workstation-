#!/usr/bin/env python3
"""Forward a loopback-only CI port to one disposable Docker container."""
import ipaddress
import os
import select
import socket
import socketserver
import sys

target = ipaddress.ip_address(sys.argv[1])
if target.version != 4 or not target.is_private or target.is_loopback:
    raise SystemExit("CI_PRIVATE_CONTAINER_ADDRESS_REQUIRED")


class Forward(socketserver.BaseRequestHandler):
    def handle(self):
        try:
            with socket.create_connection((str(target), 80), timeout=10) as upstream:
                self.request.settimeout(20)
                upstream.settimeout(20)
                sockets = [self.request, upstream]
                while True:
                    readable, _, _ = select.select(sockets, [], [], 30)
                    if not readable:
                        return
                    for source in readable:
                        data = source.recv(65536)
                        if not data:
                            return
                        destination = upstream if source is self.request else self.request
                        destination.sendall(data)
        except (OSError, TimeoutError):
            return


class Server(socketserver.ThreadingTCPServer):
    daemon_threads = True
    allow_reuse_address = False


with Server(("127.0.0.1", 0), Forward) as server:
    fd = os.open(sys.argv[2], os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600)
    with os.fdopen(fd, "w", encoding="ascii") as output:
        output.write(str(server.server_address[1]))
    server.serve_forever()
