import { join, extname } from "node:path";
import { readFile } from "node:fs/promises";
import { sendResponse } from "./sendResponse.js";
import { getContentType } from "./getContentType.js";

export async function serveStatic(req, res, baseDir) {
  const publicDir = join(baseDir, "public");
  const filePath = join(publicDir, req.url === "/" ? "index.html" : req.url);

  const ext = extname(filePath);

  const contentType = getContentType(ext);

  try {
    const content = await readFile(filePath);
    sendResponse(res, 200, contentType, content);
  } catch (err) {
    if (err.code === "ENOENT") {
      const content = await readFile(join(publicDir, "404.html"));
      sendResponse(res, 404, "text/html", content);
    } else {
      sendResponse(
        res,
        500,
        "text/html",
        "<html><h1>Server Error: ${err.code}</h1></html>",
      );
    }
  }
}
