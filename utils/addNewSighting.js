import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "crypto";
import { getData } from "./getData.js";

export const addNewSighting = async (newSighting) => {
  try {
    const parsedData = await getData();
    let uuid = randomUUID();

    parsedData.push({ uuid, ...newSighting });

    const pathJSON = join("data", "data.json");

    await writeFile(pathJSON, JSON.stringify(parsedData, null, 2), "utf8");
  } catch (err) {
    throw new Error(`Somethings off: ${err}`);
  }
};
