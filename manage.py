"""
Simple CLI manager for RS PANEL ZONE (lightweight, no Django bloat).

Usage:
  python manage.py runserver          Start server at http://127.0.0.1:8000
  python manage.py runserver 8080     Start server on custom port
  python manage.py initdb             Initialize SQLite store.db tables
  python manage.py status             Show SQLite database counts
"""

import sys
import server


def cmd_runserver(args):
    if args:
        target = args[0]
        if ":" in target:
            host, port_str = target.rsplit(":", 1)
            server.HOST = host or server.HOST
            server.PORT = int(port_str)
        else:
            server.PORT = int(target)
    server.main()


def cmd_initdb():
    server.init_db()
    print(f"SQLite database ready: {server.DB_PATH}")


def cmd_status():
    server.init_db()
    with server.DB_LOCK, server.get_conn() as conn:
        users = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
        orders = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
        deposits = conn.execute("SELECT COUNT(*) FROM deposits").fetchone()[0]
        keys = conn.execute("SELECT COUNT(*) FROM api_keys").fetchone()[0]
    print(f"DB: {server.DB_PATH.name} | Users: {users} | Orders: {orders} | Deposits: {deposits} | API Keys: {keys}")


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else "help"
    rest = sys.argv[2:]

    if cmd == "runserver":
        cmd_runserver(rest)
    elif cmd == "initdb":
        cmd_initdb()
    elif cmd == "status":
        cmd_status()
    else:
        print(__doc__.strip())


if __name__ == "__main__":
    main()
