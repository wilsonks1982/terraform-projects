import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";

/*
  ESM version of the Lambda handler.
  - Uses import / export syntax and computes __dirname via import.meta.url.
  - Exports a named `handler` function (Lambda handler name: handler.handler).
*/

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Table name (set via Lambda env var TABLE_NAME or fallback)
const TABLE_NAME = process.env.TABLE_NAME || "Messages";

// DynamoDB client (Lambda will use role credentials automatically)
const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

// Helper to build standard JSON responses with CORS
function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*", // tighten in production
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    },
    body: JSON.stringify(body),
  };
}

function htmlResponse(html) {
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
    body: html,
  };
}

export const handler = async (event) => {
  try {
    // Determine HTTP method and path (compatible with Function URLs and API GWv2)
    const method =
      (event.requestContext &&
        event.requestContext.http &&
        event.requestContext.http.method) ||
      event.httpMethod ||
      (event.requestContext && event.requestContext.httpMethod) ||
      "GET";

    const rawPath = event.rawPath || event.path || "/";

    // OPTIONS preflight handler
    if (method === "OPTIONS") {
      return {
        statusCode: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
        body: "",
      };
    }

    // Serve the static HTML page at root "/"
    if ((rawPath === "/" || rawPath === "") && method === "GET") {
      const htmlFilePath = path.join(__dirname, "index.html");
      const html = fs.readFileSync(htmlFilePath, { encoding: "utf8" });
      return htmlResponse(html);
    }

    // API endpoints under /messages
    if (rawPath === "/messages") {
      if (method === "POST") {
        // Expect JSON body: { name: "...", text: "..." }
        let bodyObj = {};
        if (typeof event.body === "string") {
          const textBody = event.isBase64Encoded
            ? Buffer.from(event.body, "base64").toString("utf8")
            : event.body;
          bodyObj = JSON.parse(textBody || "{}");
        } else if (typeof event.body === "object" && event.body !== null) {
          bodyObj = event.body;
        }

        const name = (bodyObj.name || "").toString().trim();
        const text = (bodyObj.text || "").toString().trim();
        if (!name || !text) {
          return jsonResponse(400, { error: "name and text are required" });
        }

        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
        const item = {
          id,
          name,
          text,
          createdAt: new Date().toISOString(),
        };

        await ddb.send(
          new PutCommand({
            TableName: TABLE_NAME,
            Item: item,
          })
        );

        return jsonResponse(201, { item });
      }

      if (method === "GET") {
        // Simple scan to return all messages (suitable for small demos)
        const result = await ddb.send(
          new ScanCommand({
            TableName: TABLE_NAME,
          })
        );
        const items = result.Items || [];
        // Sort descending by createdAt
        items.sort((a, b) =>
          a.createdAt > b.createdAt ? -1 : a.createdAt < b.createdAt ? 1 : 0
        );
        return jsonResponse(200, { items });
      }
    }

    // Not found
    return jsonResponse(404, { error: "Not found" });
  } catch (err) {
    console.error("Handler error:", err);
    return jsonResponse(500, {
      error: err && err.message ? err.message : "Internal error",
    });
  }
};
