import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT) || 3000;
const host = "0.0.0.0";
const entryFile = path.join(__dirname, "Proposal-Studio-Offline.html");

app.disable("x-powered-by");

app.get(["/", "/index.html", "/Proposal-Studio-Offline.html"], (_req, res) => {
  res.sendFile(entryFile);
});

app.use(
  "/docs",
  express.static(path.join(__dirname, "docs"), {
    dotfiles: "ignore",
    index: false,
  })
);

app.use((_req, res) => {
  res.sendFile(entryFile);
});

app.listen(port, host, () => {
  console.log(`Proposal Studio listening on http://${host}:${port}`);
});
