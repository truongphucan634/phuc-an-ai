
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, "data");
const KNOWLEDGE_FILE = path.join(DATA_DIR, "knowledge.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(KNOWLEDGE_FILE)) {
  fs.writeFileSync(KNOWLEDGE_FILE, "[]", "utf8");
}

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === "GET" && new URL(req.url, "http://localhost").pathname === "/") {
    return res.end(JSON.stringify({
      app: "PHUC AN AI",
      server: "online",
      version: "1.0.0"
    }));
  }

  if (req.method === "GET" && new URL(req.url, "http://localhost").pathname === "/knowledge") {
    try {
      const knowledge = JSON.parse(
        fs.readFileSync(KNOWLEDGE_FILE, "utf8")
      );
      return res.end(JSON.stringify(knowledge));
    } catch {
      res.writeHead(500);
      return res.end(JSON.stringify({ error: "Loi doc kho tri thuc" }));
    }
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Khong tim thay duong dan" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("================================");
  console.log("       PHUC AN AI SERVER");
  console.log("================================");
  console.log("May chu dang chay tai:");
  console.log(`http://127.0.0.1:${PORT}`);
});
