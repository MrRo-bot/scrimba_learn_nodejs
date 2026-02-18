import { getData } from "../utils/getData.js";
import { sendResponse } from "../utils/sendResponse.js";
import { addNewSighting } from "../utils/addNewSighting.js";
import { parseJSONBody } from "../utils/parseJSONBody.js";
import { sanitizeInput } from "../utils/sanitizeInput.js";
import { sightingEvents } from "../events/sightingEvents.js";

export async function handleGet(res) {
  const data = await getData();
  const content = JSON.stringify(data);
  sendResponse(res, 200, "application/json", content);
}

export async function handlePost(req, res) {
  const parsedBody = await parseJSONBody(req);
  const sanitizedBody = sanitizeInput(parsedBody);
  await addNewSighting(sanitizedBody);
  sightingEvents.emit("sighting-added", sanitizedBody);
  try {
    sendResponse(res, 201, "application/json", JSON.stringify(sanitizedBody));
  } catch (error) {
    sendResponse(
      res,
      400,
      "application/json",
      JSON.stringify({ error: error }),
    );
  }
}
