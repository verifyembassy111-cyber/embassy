const { onRequest } = require("firebase-functions/v2/https");
const next = require("next");

const isDev = process.env.NODE_ENV !== "production";

const server = next({
  dev: isDev,
  conf: { distDir: ".next" },
});

const nextjsHandle = server.getRequestHandler();
exports.nextServer = onRequest((req, res) => server.prepare().then(() => nextjsHandle(req, res)));