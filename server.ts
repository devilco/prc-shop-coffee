import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import crypto from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("database.db");

// --- Password hashing helpers (no extra deps — uses built-in crypto) ---
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const incoming = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(incoming, "hex"));
}

// --- Simple session token store with 24h TTL (in-memory, suitable for local demo) ---
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const sessions = new Map<string, { userId: number; expiresAt: number }>();

function createSession(userId: number): string {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, { userId, expiresAt: Date.now() + SESSION_TTL_MS });
  return token;
}

function getUserIdFromToken(token: string | undefined): number | null {
  if (!token) return null;
  const entry = sessions.get(token);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    sessions.delete(token);
    return null;
  }
  return entry.userId;
}

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT,
    avatar TEXT,
    role TEXT
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    order_number TEXT,
    date TEXT,
    items TEXT,
    total TEXT,
    status TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

// --- Auth middleware ---
function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = req.headers["x-session-token"] as string | undefined;
  const userId = getUserIdFromToken(token);
  if (!userId) {
    res.status(401).json({ error: "Unauthorized. Please log in." });
    return;
  }
  (req as any).sessionUserId = userId;
  next();
}

// --- Simple in-memory rate limiter ---
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function rateLimit(maxRequests: number, windowMs: number) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const entry = rateLimitMap.get(ip);

    if (!entry || now > entry.resetAt) {
      rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (entry.count >= maxRequests) {
      res.status(429).json({ error: 'Too many requests. Please try again later.' });
      return;
    }

    entry.count++;
    next();
  };
}

// Clean up stale rate limit and expired session entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap.entries()) {
    if (now > entry.resetAt) rateLimitMap.delete(ip);
  }
  for (const [token, session] of sessions.entries()) {
    if (now > session.expiresAt) sessions.delete(token);
  }
}, 5 * 60 * 1000);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || `http://localhost:${PORT}`;

  // --- Security headers ---
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.removeHeader('X-Powered-By');
    next();
  });

  // --- CORS — restricted to configured origin ---
  app.use((req, res, next) => {
    const requestOrigin = req.headers.origin;
    if (requestOrigin && requestOrigin === ALLOWED_ORIGIN) {
      res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
      res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,x-session-token');
    if (req.method === 'OPTIONS') { res.sendStatus(204); return; }
    next();
  });

  app.use(express.json({ limit: '100kb' }));

  // Auth Routes — rate limited to 10 attempts per 15 minutes per IP
  app.post("/api/signup", rateLimit(10, 15 * 60 * 1000), (req, res) => {
    const { email, password, firstName, lastName, role } = req.body;

    // Input validation
    if (!email || !password || !firstName || !lastName) {
      res.status(400).json({ error: "All fields (email, password, firstName, lastName) are required." });
      return;
    }
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: "Invalid email address." });
      return;
    }
    if (typeof password !== "string" || password.length < 6) {
      res.status(400).json({ error: "Password must be at least 6 characters." });
      return;
    }

    const name = `${String(firstName).trim()} ${String(lastName).trim()}`;
    const avatar = "/images/demo-avatar.svg";
    const hashed = hashPassword(password);
    const safeRole = ["enthusiast", "barista", "roaster"].includes(role) ? role : "enthusiast";

    try {
      const stmt = db.prepare("INSERT INTO users (email, password, name, avatar, role) VALUES (?, ?, ?, ?, ?)");
      const result = stmt.run(email.toLowerCase().trim(), hashed, name, avatar, safeRole);
      const userId = result.lastInsertRowid as number;
      const token = createSession(userId);
      // Never send password back to client
      res.json({ id: userId, email: email.toLowerCase().trim(), name, avatar, role: safeRole, token });
    } catch (error: any) {
      if (error.message?.includes("UNIQUE")) {
        res.status(400).json({ error: "An account with this email already exists." });
      } else {
        res.status(400).json({ error: "Could not create account. Please try again." });
      }
    }
  });

  app.post("/api/login", rateLimit(10, 15 * 60 * 1000), (req, res) => {
    const { email, password } = req.body;

    // Input validation
    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required." });
      return;
    }

    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(String(email).toLowerCase().trim()) as any;

    if (!user || !verifyPassword(String(password), user.password)) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }

    const token = createSession(user.id);
    // Strip password before sending to client
    const { password: _pw, ...safeUser } = user;
    res.json({ ...safeUser, token });
  });

  // Order Routes — all protected by auth middleware
  app.get("/api/orders/:userId", requireAuth, (req, res) => {
    const sessionUserId = (req as any).sessionUserId;
    const requestedUserId = parseInt(req.params.userId, 10);

    // Users can only access their own orders
    if (sessionUserId !== requestedUserId) {
      res.status(403).json({ error: "Forbidden." });
      return;
    }

    const orders = db.prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC").all(requestedUserId);
    res.json(orders);
  });

  app.post("/api/orders", requireAuth, (req, res) => {
    const sessionUserId = (req as any).sessionUserId;
    const { userId, items, total } = req.body;

    // Validate required fields
    if (!userId || !items || total === undefined) {
      res.status(400).json({ error: "userId, items, and total are required." });
      return;
    }
    if (sessionUserId !== parseInt(String(userId), 10)) {
      res.status(403).json({ error: "Forbidden." });
      return;
    }

    const orderNumber = `PRC-${Math.floor(1000 + Math.random() * 9000)}`;
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    try {
      const stmt = db.prepare("INSERT INTO orders (user_id, order_number, date, items, total, status) VALUES (?, ?, ?, ?, ?, ?)");
      stmt.run(sessionUserId, orderNumber, date, String(items), String(total), "Order Placed");
      res.json({ success: true, orderNumber });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to place order." });
    }
  });

  app.patch("/api/orders/:id/status", requireAuth, (req, res) => {
    const { status } = req.body;
    const { id } = req.params;
    const sessionUserId = (req as any).sessionUserId;

    const validStatuses = ["Order Placed", "Processing", "Packed", "Shipped", "Delivered"];
    if (!status || !validStatuses.includes(status)) {
      res.status(400).json({ error: "Invalid status value." });
      return;
    }

    // Verify this order belongs to the session user
    const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(id) as any;
    if (!order || order.user_id !== sessionUserId) {
      res.status(403).json({ error: "Forbidden." });
      return;
    }

    try {
      db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, id);
      res.json({ success: true });
    } catch {
      res.status(400).json({ error: "Failed to update order status." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        fs: { allow: ['.'] },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Static files with caching for production
    const staticDir = path.join(__dirname, "dist");
    app.use(express.static(staticDir, {
      maxAge: '1d',
      etag: true,
      lastModified: true,
    }));
    app.get("*", (req, res) => {
      res.sendFile(path.join(staticDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
