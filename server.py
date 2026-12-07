"""
RS PANEL ZONE - Lightweight Python + SQLite Backend
Zero external dependencies (uses Python stdlib: http.server + sqlite3).
Run: python server.py
"""

from contextlib import contextmanager
from datetime import date
import hashlib
import hmac
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import random
import secrets
import sqlite3
import threading
from urllib.parse import parse_qs, urlparse

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "store.db"
HOST = os.environ.get("RS_HOST", "127.0.0.1")
PORT = int(os.environ.get("RS_PORT", "8000"))

DB_LOCK = threading.Lock()


@contextmanager
def get_conn():
    conn = sqlite3.connect(str(DB_PATH), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()


def init_db():
    with DB_LOCK, get_conn() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                phone TEXT NOT NULL DEFAULT '',
                password_hash TEXT NOT NULL,
                balance REAL NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS panel_overrides (
                panel_id TEXT PRIMARY KEY,
                override_json TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS custom_panels (
                panel_id TEXT PRIMARY KEY,
                panel_json TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS api_keys (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                panel_id TEXT NOT NULL,
                key_value TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS orders (
                id TEXT PRIMARY KEY,
                user_email TEXT NOT NULL,
                buyer_name TEXT NOT NULL,
                item TEXT NOT NULL,
                key_value TEXT NOT NULL,
                source TEXT NOT NULL,
                amount TEXT NOT NULL,
                price_num REAL NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS deposits (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_email TEXT NOT NULL,
                method TEXT NOT NULL,
                phone TEXT NOT NULL,
                trx_id TEXT NOT NULL,
                amount REAL NOT NULL,
                created_at TEXT NOT NULL
            );
            """
        )
        conn.execute(
            "INSERT OR IGNORE INTO settings (key, value) VALUES ('key_mode', 'fallback')"
        )
        conn.execute(
            "INSERT OR IGNORE INTO settings (key, value) VALUES ('admin_pin', '1234')"
        )
        conn.commit()


def hash_password(password: str) -> str:
    salt = secrets.token_hex(8)
    digest = hashlib.sha256(f"{salt}:{password}".encode("utf-8")).hexdigest()
    return f"{salt}${digest}"


def verify_password(password: str, stored: str) -> bool:
    if "$" not in stored:
        return False
    salt, expected = stored.split("$", 1)
    actual = hashlib.sha256(f"{salt}:{password}".encode("utf-8")).hexdigest()
    return hmac.compare_digest(actual, expected)


def gen_fallback_key() -> str:
    chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    p1 = "".join(random.choice(chars) for _ in range(4))
    p2 = "".join(random.choice(chars) for _ in range(4))
    return f"KEY-{p1}-{p2}"


def get_setting(conn, key: str, default: str = "") -> str:
    row = conn.execute("SELECT value FROM settings WHERE key = ?", (key,)).fetchone()
    return row["value"] if row else default


def check_pin(conn, pin: str) -> bool:
    expected = get_setting(conn, "admin_pin", "1234")
    return hmac.compare_digest(str(pin or "").strip(), expected)


def load_catalog_meta(conn):
    overrides = {}
    for r in conn.execute("SELECT panel_id, override_json FROM panel_overrides"):
        overrides[r["panel_id"]] = json.loads(r["override_json"])

    custom_panels = []
    for r in conn.execute("SELECT panel_json FROM custom_panels ORDER BY rowid ASC"):
        custom_panels.append(json.loads(r["panel_json"]))

    key_pools = {}
    for r in conn.execute("SELECT panel_id, key_value FROM api_keys ORDER BY id ASC"):
        key_pools.setdefault(r["panel_id"], []).append(r["key_value"])

    key_mode = get_setting(conn, "key_mode", "fallback")
    return overrides, custom_panels, key_pools, key_mode


def format_order_row(r):
    return {
        "id": r["id"],
        "userEmail": r["user_email"],
        "buyerName": r["buyer_name"],
        "item": r["item"],
        "key": r["key_value"],
        "source": r["source"],
        "amount": r["amount"],
        "priceNum": r["price_num"],
        "date": r["created_at"],
    }


def format_deposit_row(r):
    return {
        "id": r["id"],
        "userEmail": r["user_email"],
        "method": r["method"],
        "phone": r["phone"],
        "trxId": r["trx_id"],
        "amount": r["amount"],
        "date": r["created_at"],
    }


def build_state_payload(conn, email: str = ""):
    overrides, custom_panels, key_pools, key_mode = load_catalog_meta(conn)
    norm_email = email.strip().lower()

    user_obj = None
    balance = 0
    my_orders = []
    deposits = []

    if norm_email:
        u = conn.execute(
            "SELECT name, email, phone, balance FROM users WHERE email = ?",
            (norm_email,),
        ).fetchone()
        if u:
            user_obj = {"name": u["name"], "email": u["email"], "phone": u["phone"]}
            balance = u["balance"]
            my_orders = [
                format_order_row(r)
                for r in conn.execute(
                    "SELECT * FROM orders WHERE user_email = ? ORDER BY rowid DESC",
                    (norm_email,),
                )
            ]
            deposits = [
                format_deposit_row(r)
                for r in conn.execute(
                    "SELECT * FROM deposits WHERE user_email = ? ORDER BY id DESC",
                    (norm_email,),
                )
            ]

    recent_rows = conn.execute(
        "SELECT buyer_name, item, amount FROM orders ORDER BY rowid DESC LIMIT 5"
    ).fetchall()
    recent_orders = [
        {
            "name": r["buyer_name"],
            "item": r["item"],
            "amount": r["amount"],
            "color": "linear-gradient(135deg, #2563eb, #1d4ed8)",
            "verified": True,
        }
        for r in recent_rows
    ]

    return {
        "user": user_obj,
        "balance": balance,
        "myOrders": my_orders,
        "deposits": deposits,
        "recentOrders": recent_orders,
        "productOverrides": overrides,
        "customProducts": custom_panels,
        "keyPools": key_pools,
        "keyMode": key_mode,
    }


class PanelStoreHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {format % args}")

    def send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length <= 0:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            return self.send_json(200, {"ok": True, "db": DB_PATH.name})

        if parsed.path == "/api/state":
            qs = parse_qs(parsed.query)
            email = (qs.get("email") or [""])[0]
            with DB_LOCK, get_conn() as conn:
                return self.send_json(200, build_state_payload(conn, email))

        # Protect DB, server source, and scripts from direct static HTTP downloads
        clean_path = parsed.path.lower()
        if clean_path.endswith((".db", ".db-journal", ".py", ".bat")):
            return self.send_error(404, "Not found")

        if parsed.path == "/":
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        try:
            data = self.read_json_body()
        except Exception:
            return self.send_json(400, {"error": "Invalid JSON payload"})

        if parsed.path == "/api/auth/register":
            return self.handle_register(data)
        if parsed.path == "/api/auth/login":
            return self.handle_login(data)
        if parsed.path == "/api/auth/profile":
            return self.handle_profile(data)
        if parsed.path == "/api/deposit":
            return self.handle_deposit(data)
        if parsed.path == "/api/order":
            return self.handle_order(data)
        if parsed.path == "/api/admin/unlock":
            return self.handle_admin_unlock(data)
        if parsed.path == "/api/admin/mode":
            return self.handle_admin_mode(data)
        if parsed.path == "/api/admin/panel/save":
            return self.handle_admin_panel_save(data)
        if parsed.path == "/api/admin/panel/add":
            return self.handle_admin_panel_add(data)
        if parsed.path == "/api/admin/keys/append":
            return self.handle_admin_keys_append(data)
        if parsed.path == "/api/admin/keys/delete":
            return self.handle_admin_keys_delete(data)
        if parsed.path == "/api/admin/credit":
            return self.handle_admin_credit(data)
        if parsed.path == "/api/admin/reset":
            return self.handle_admin_reset(data)

        return self.send_json(404, {"error": "Endpoint not found"})

    def handle_register(self, data):
        email = str(data.get("email", "")).strip().lower()
        password = str(data.get("password", "")).strip()
        name = str(data.get("name", "")).strip() or (email.split("@")[0] if email else "")
        if not email or "@" not in email:
            return self.send_json(400, {"error": "Valid email required"})
        if len(password) < 4:
            return self.send_json(400, {"error": "Password must be at least 4 characters"})

        today = date.today().isoformat()
        with DB_LOCK, get_conn() as conn:
            existing = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
            if existing:
                return self.send_json(400, {"error": "This email is already registered. Please Login."})
            conn.execute(
                "INSERT INTO users (name, email, phone, password_hash, balance, created_at) VALUES (?, ?, '', ?, 0, ?)",
                (name, email, hash_password(password), today),
            )
            conn.commit()
            return self.send_json(200, {"ok": True, **build_state_payload(conn, email)})

    def handle_login(self, data):
        email = str(data.get("email", "")).strip().lower()
        password = str(data.get("password", "")).strip()
        if not email or not password:
            return self.send_json(400, {"error": "Email and password required"})

        with DB_LOCK, get_conn() as conn:
            u = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
            if not u or not verify_password(password, u["password_hash"]):
                return self.send_json(401, {"error": "Wrong email or password. Need an account? Click Create Account."})
            return self.send_json(200, {"ok": True, **build_state_payload(conn, email)})

    def handle_profile(self, data):
        email = str(data.get("email", "")).strip().lower()
        name = str(data.get("name", "")).strip()
        phone = str(data.get("phone", "")).strip()
        new_pass = str(data.get("newPassword", "")).strip()
        if not email:
            return self.send_json(400, {"error": "User email required"})

        with DB_LOCK, get_conn() as conn:
            u = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
            if not u:
                return self.send_json(404, {"error": "User not found"})
            final_name = name or u["name"]
            if new_pass:
                conn.execute(
                    "UPDATE users SET name = ?, phone = ?, password_hash = ? WHERE email = ?",
                    (final_name, phone, hash_password(new_pass), email),
                )
            else:
                conn.execute(
                    "UPDATE users SET name = ?, phone = ? WHERE email = ?",
                    (final_name, phone, email),
                )
            conn.commit()
            return self.send_json(200, {"ok": True, **build_state_payload(conn, email)})

    def handle_deposit(self, data):
        email = str(data.get("email", "")).strip().lower() or "user@rspanelzone.local"
        method = str(data.get("method", "bKash")).strip()
        phone = str(data.get("phone", "")).strip()
        trx_id = str(data.get("trxId", "")).strip().upper()
        try:
            amount = float(data.get("amount", 0))
        except Exception:
            amount = 0

        if amount < 10 or not phone or not trx_id:
            return self.send_json(400, {"error": "Enter valid amount (>=10), phone, and TrxID"})

        today = date.today().isoformat()
        with DB_LOCK, get_conn() as conn:
            conn.execute("BEGIN IMMEDIATE")
            u = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
            if not u:
                conn.execute(
                    "INSERT INTO users (name, email, phone, password_hash, balance, created_at) VALUES (?, ?, ?, ?, 0, ?)",
                    ("Panel User", email, phone, hash_password(secrets.token_hex(8)), today),
                )
            conn.execute("UPDATE users SET balance = balance + ? WHERE email = ?", (amount, email))
            conn.execute(
                "INSERT INTO deposits (user_email, method, phone, trx_id, amount, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                (email, method, phone, trx_id, amount, today),
            )
            conn.commit()
            return self.send_json(200, {"ok": True, **build_state_payload(conn, email)})

    def handle_order(self, data):
        email = str(data.get("email", "")).strip().lower()
        product_id = str(data.get("productId", "")).strip()
        pkg_label = str(data.get("pkgLabel", "")).strip()
        item_text = str(data.get("itemText", "")).strip()
        default_maint = bool(data.get("defaultMaintenance", False))
        qty = max(1, min(10, int(data.get("qty", 1) or 1)))
        try:
            need = float(data.get("need", 0))
        except Exception:
            need = 0

        if not email or not product_id or need <= 0:
            return self.send_json(400, {"error": "Invalid order request"})

        today = date.today().isoformat()
        with DB_LOCK, get_conn() as conn:
            conn.execute("BEGIN IMMEDIATE")
            u = conn.execute("SELECT name, balance FROM users WHERE email = ?", (email,)).fetchone()
            if not u:
                conn.rollback()
                return self.send_json(401, {"error": "Please login first"})
            if u["balance"] < need:
                conn.rollback()
                return self.send_json(400, {"error": "Insufficient wallet balance"})

            ov_row = conn.execute(
                "SELECT override_json FROM panel_overrides WHERE panel_id = ?",
                (product_id,),
            ).fetchone()
            ov = json.loads(ov_row["override_json"]) if ov_row else {}
            stock_status = ov.get("stockStatus") or ("maintenance" if default_maint else "in_stock")
            if stock_status != "in_stock":
                conn.rollback()
                return self.send_json(400, {"error": f"Panel is currently {stock_status.replace('_', ' ').upper()}"})

            key_mode = get_setting(conn, "key_mode", "fallback")
            pool_rows = list(
                conn.execute(
                    "SELECT id, key_value FROM api_keys WHERE panel_id = ? ORDER BY id ASC",
                    (product_id,),
                ).fetchall()
            )
            norm_label = pkg_label.upper()

            delivered = []
            used_ids = []
            from_pool = 0

            for _ in range(qty):
                match_idx = -1
                for i, r in enumerate(pool_rows):
                    val = r["key_value"]
                    if "|" in val and val.split("|", 1)[0].strip().upper() == norm_label:
                        match_idx = i
                        break
                if match_idx == -1:
                    for i, r in enumerate(pool_rows):
                        if "|" not in r["key_value"]:
                            match_idx = i
                            break

                if match_idx >= 0:
                    picked = pool_rows.pop(match_idx)
                    used_ids.append(picked["id"])
                    raw_val = picked["key_value"]
                    actual_key = raw_val.split("|", 1)[1].strip() if "|" in raw_val else raw_val
                    delivered.append(actual_key)
                    from_pool += 1
                elif key_mode != "strict":
                    delivered.append(gen_fallback_key())

            if len(delivered) < qty:
                conn.rollback()
                return self.send_json(400, {"error": "API Key stock out! Try another package or wait for restock."})

            for kid in used_ids:
                conn.execute("DELETE FROM api_keys WHERE id = ?", (kid,))

            conn.execute("UPDATE users SET balance = balance - ? WHERE email = ?", (need, email))
            order_id = f"ORD-{random.randint(10000, 99999)}"
            key_str = " | ".join(delivered)
            source = "API Pool" if from_pool > 0 else "Auto Gen"
            amt_num = int(need) if need == int(need) else need
            amount_str = f"{amt_num}৳"

            conn.execute(
                """
                INSERT INTO orders (id, user_email, buyer_name, item, key_value, source, amount, price_num, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (order_id, email, u["name"], item_text, key_str, source, amount_str, need, today),
            )
            conn.commit()
            return self.send_json(
                200,
                {
                    "ok": True,
                    "deliveredKey": key_str,
                    "source": source,
                    **build_state_payload(conn, email),
                },
            )

    def _admin_snapshot(self, conn):
        overrides, custom_panels, key_pools, key_mode = load_catalog_meta(conn)
        orders = [
            format_order_row(r)
            for r in conn.execute("SELECT * FROM orders ORDER BY rowid DESC")
        ]
        deposits = [
            format_deposit_row(r)
            for r in conn.execute("SELECT * FROM deposits ORDER BY id DESC")
        ]
        users = [
            {"name": r["name"], "email": r["email"], "balance": r["balance"]}
            for r in conn.execute("SELECT name, email, balance FROM users ORDER BY id DESC")
        ]
        total_bal = sum(u["balance"] for u in users)
        return {
            "ok": True,
            "productOverrides": overrides,
            "customProducts": custom_panels,
            "keyPools": key_pools,
            "keyMode": key_mode,
            "orders": orders,
            "deposits": deposits,
            "users": users,
            "totalWalletBalance": total_bal,
        }

    def handle_admin_unlock(self, data):
        with DB_LOCK, get_conn() as conn:
            if not check_pin(conn, data.get("pin")):
                return self.send_json(401, {"error": "Wrong Admin PIN! Default is 1234."})
            return self.send_json(200, self._admin_snapshot(conn))

    def handle_admin_mode(self, data):
        mode = "strict" if data.get("keyMode") == "strict" else "fallback"
        with DB_LOCK, get_conn() as conn:
            if not check_pin(conn, data.get("pin")):
                return self.send_json(401, {"error": "Invalid Admin PIN"})
            conn.execute(
                "INSERT OR REPLACE INTO settings (key, value) VALUES ('key_mode', ?)",
                (mode,),
            )
            conn.commit()
            return self.send_json(200, self._admin_snapshot(conn))

    def handle_admin_panel_save(self, data):
        panel_id = str(data.get("panelId", "")).strip()
        override = data.get("override") or {}
        if not panel_id:
            return self.send_json(400, {"error": "panelId required"})
        with DB_LOCK, get_conn() as conn:
            if not check_pin(conn, data.get("pin")):
                return self.send_json(401, {"error": "Invalid Admin PIN"})
            prev_row = conn.execute(
                "SELECT override_json FROM panel_overrides WHERE panel_id = ?",
                (panel_id,),
            ).fetchone()
            merged = json.loads(prev_row["override_json"]) if prev_row else {}
            merged.update(override)
            conn.execute(
                "INSERT OR REPLACE INTO panel_overrides (panel_id, override_json) VALUES (?, ?)",
                (panel_id, json.dumps(merged, ensure_ascii=False)),
            )
            conn.commit()
            return self.send_json(200, self._admin_snapshot(conn))

    def handle_admin_panel_add(self, data):
        product = data.get("product") or {}
        keys = [str(k).strip() for k in (data.get("keys") or []) if str(k).strip()]
        panel_id = str(product.get("id", "")).strip()
        if not panel_id:
            return self.send_json(400, {"error": "Invalid panel payload"})
        with DB_LOCK, get_conn() as conn:
            if not check_pin(conn, data.get("pin")):
                return self.send_json(401, {"error": "Invalid Admin PIN"})
            conn.execute(
                "INSERT OR REPLACE INTO custom_panels (panel_id, panel_json) VALUES (?, ?)",
                (panel_id, json.dumps(product, ensure_ascii=False)),
            )
            for k in keys:
                conn.execute(
                    "INSERT INTO api_keys (panel_id, key_value) VALUES (?, ?)",
                    (panel_id, k),
                )
            conn.commit()
            return self.send_json(200, self._admin_snapshot(conn))

    def handle_admin_keys_append(self, data):
        panel_id = str(data.get("panelId", "")).strip()
        keys = [str(k).strip() for k in (data.get("keys") or []) if str(k).strip()]
        if not panel_id or not keys:
            return self.send_json(400, {"error": "panelId and keys required"})
        with DB_LOCK, get_conn() as conn:
            if not check_pin(conn, data.get("pin")):
                return self.send_json(401, {"error": "Invalid Admin PIN"})
            for k in keys:
                conn.execute(
                    "INSERT INTO api_keys (panel_id, key_value) VALUES (?, ?)",
                    (panel_id, k),
                )
            conn.commit()
            return self.send_json(200, self._admin_snapshot(conn))

    def handle_admin_keys_delete(self, data):
        panel_id = str(data.get("panelId", "")).strip()
        clear_all = bool(data.get("clearAll", False))
        tier_label = str(data.get("tierLabel", "")).strip()
        key_value = data.get("keyValue")
        idx = data.get("index")
        if not panel_id:
            return self.send_json(400, {"error": "panelId required"})
        with DB_LOCK, get_conn() as conn:
            if not check_pin(conn, data.get("pin")):
                return self.send_json(401, {"error": "Invalid Admin PIN"})
            if clear_all and tier_label:
                norm_tier = tier_label.upper()
                rows = conn.execute(
                    "SELECT id, key_value FROM api_keys WHERE panel_id = ?",
                    (panel_id,),
                ).fetchall()
                for r in rows:
                    val = r["key_value"]
                    if norm_tier == "__GENERAL__":
                        if "|" not in val:
                            conn.execute("DELETE FROM api_keys WHERE id = ?", (r["id"],))
                    elif "|" in val and val.split("|", 1)[0].strip().upper() == norm_tier:
                        conn.execute("DELETE FROM api_keys WHERE id = ?", (r["id"],))
            elif clear_all:
                conn.execute("DELETE FROM api_keys WHERE panel_id = ?", (panel_id,))
            elif key_value is not None:
                row = conn.execute(
                    "SELECT id FROM api_keys WHERE panel_id = ? AND key_value = ? ORDER BY id ASC LIMIT 1",
                    (panel_id, str(key_value)),
                ).fetchone()
                if row:
                    conn.execute("DELETE FROM api_keys WHERE id = ?", (row["id"],))
            elif idx is not None:
                rows = conn.execute(
                    "SELECT id FROM api_keys WHERE panel_id = ? ORDER BY id ASC",
                    (panel_id,),
                ).fetchall()
                idx_int = int(idx)
                if 0 <= idx_int < len(rows):
                    conn.execute("DELETE FROM api_keys WHERE id = ?", (rows[idx_int]["id"],))
            conn.commit()
            return self.send_json(200, self._admin_snapshot(conn))

    def handle_admin_credit(self, data):
        email = str(data.get("email", "")).strip().lower()
        try:
            amt = float(data.get("amount", 0))
        except Exception:
            amt = 0
        if amt <= 0:
            return self.send_json(400, {"error": "Valid positive amount required"})

        today = date.today().isoformat()
        with DB_LOCK, get_conn() as conn:
            if not check_pin(conn, data.get("pin")):
                return self.send_json(401, {"error": "Invalid Admin PIN"})
            target_email = email
            if not target_email:
                latest = conn.execute("SELECT email FROM users ORDER BY id DESC LIMIT 1").fetchone()
                target_email = latest["email"] if latest else "user@rspanelzone.local"
            u = conn.execute("SELECT id FROM users WHERE email = ?", (target_email,)).fetchone()
            if not u:
                conn.execute(
                    "INSERT INTO users (name, email, phone, password_hash, balance, created_at) VALUES (?, ?, '', ?, 0, ?)",
                    ("Panel User", target_email, hash_password(secrets.token_hex(8)), today),
                )
            conn.execute("UPDATE users SET balance = balance + ? WHERE email = ?", (amt, target_email))
            conn.execute(
                "INSERT INTO deposits (user_email, method, phone, trx_id, amount, created_at) VALUES (?, 'Admin Credit', 'ADMIN', ?, ?, ?)",
                (target_email, f"ADM-{random.randint(1000, 9999)}", amt, today),
            )
            conn.commit()
            return self.send_json(200, self._admin_snapshot(conn))

    def handle_admin_reset(self, data):
        with DB_LOCK, get_conn() as conn:
            if not check_pin(conn, data.get("pin")):
                return self.send_json(401, {"error": "Invalid Admin PIN"})
            conn.execute("DELETE FROM panel_overrides")
            conn.execute("DELETE FROM custom_panels")
            conn.execute("DELETE FROM api_keys")
            conn.execute("INSERT OR REPLACE INTO settings (key, value) VALUES ('key_mode', 'fallback')")
            conn.commit()
            return self.send_json(200, self._admin_snapshot(conn))


def main():
    init_db()
    server = ThreadingHTTPServer((HOST, PORT), PanelStoreHandler)
    print(f"RS PANEL ZONE running at http://{HOST}:{PORT} (SQLite DB: {DB_PATH.name})")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()


if __name__ == "__main__":
    main()
