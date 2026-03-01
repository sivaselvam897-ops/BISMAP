import express from "express";
import { createServer as createViteServer } from "vite";
import session from "express-session";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(
    session({
      secret: "amd-bismap-secret-key",
      resave: false,
      saveUninitialized: true,
      cookie: { 
        secure: false, // Set to true if using https
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
      },
    })
  );

  // Auth Routes
  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    // Simple demo auth
    if (username === "admin" && password === "password") {
      (req.session as any).user = { username: "admin" };
      res.json({ success: true, user: { username: "admin" } });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  app.post("/api/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.get("/api/me", (req, res) => {
    if ((req.session as any).user) {
      res.json({ user: (req.session as any).user });
    } else {
      res.status(401).json({ message: "Not authenticated" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
