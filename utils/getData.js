import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function getData() {
  try {
    const pathJSON = join("data", "data.json");
    const data = await readFile(pathJSON, "utf8");
    const parsedData = JSON.parse(data);
    return parsedData;
  } catch (err) {
    console.log(err);
    return [];
  }
}
