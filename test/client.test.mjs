import assert from "node:assert/strict";
import test from "node:test";

import { initTRPC } from "@trpc/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import superjson from "superjson";

import { createClient } from "../dist/index.mjs";

test("batches authenticated queries and round-trips SuperJSON dates", async (t) => {
  const api = initTRPC.create({ transformer: superjson });
  const router = api.router({
    echo: api.procedure.input((value) => value).query(({ input }) => input),
  });
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url, init) => {
    const req = new Request(url, init);
    requests.push(req);
    return fetchRequestHandler({ endpoint: "/trpc", req, router });
  });

  const client = createClient({
    apiUrl: "https://api.example.test",
    bearerToken: "test-token",
    apiKey: "test-key",
    headers: { "x-share-token": "test-share" },
  });
  const dates = [new Date(0), new Date(1700000000000)];
  assert.deepEqual(await Promise.all(dates.map((date) => client.echo.query(date))), dates);
  assert.equal(requests.length, 1);
  const [request] = requests;
  assert.equal(new URL(request.url).pathname, "/trpc/echo,echo");
  assert.equal(request.headers.get("authorization"), "Bearer test-token");
  assert.equal(request.headers.get("x-api-key"), "test-key");
  assert.equal(request.headers.get("x-share-token"), "test-share");
});
