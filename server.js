import { createServer } from "node:http";
import { serveStatic } from "./utils/serveStatic.js";
import { handleGet } from "./handlers/routeHandlers.js";
import { handlePost } from "./handlers/routeHandlers.js";

const PORT = 8000;

//EXPLORE SERVER SIDE EVENTS (REAL LIFE TEMPERATURE OR SCORE UPDATES)
//EXPLORE EVENT EMITTERS
//HANDLING OTHER ENDPOINTS WHICH ARE NOT PRESENT HERE LIKE GET PUT PATCH DELETE ETC
//ALREADY DONE UUID STUDY

const __dirname = import.meta.dirname;

const server = createServer(async (req, res) => {
  if (req.url === "/api") {
    if (req.method === "GET") {
      return await handleGet(res);
    } else if (req.method === "POST") {
      handlePost(req, res);
    }
  } else if (!req.url.startsWith("/api")) {
    return await serveStatic(req, res, __dirname);
  }
});

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`));
