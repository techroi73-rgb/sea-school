import http from "node:http";
import next from "next";

const { PORT, BIND_ADDRESS, ALLOWED_HOSTS, FORM_ORIGIN } = process.env;
const hosts = ALLOWED_HOSTS.split(",").map((s) => s.trim().toLowerCase());
if (!Number(PORT) || !BIND_ADDRESS || hosts.some((h) => !h || h.includes("*")))
  throw Error("Check .env");
const dev = process.argv.includes("--dev");
const app = next({ dev, hostname: BIND_ADDRESS, port: Number(PORT) });
await app.prepare();
const handle = app.getRequestHandler();
const forms = {
  country: [
    "Parent-Name",
    "Mobile-No",
    "email",
    "Childs-Name",
    "dob",
    "Class",
    "Address",
    "Message",
  ],
  pagecontact: ["name", "email", "number", "subject", "message"],
};
http
  .createServer(async (req, res) => {
    const fail = (code) => {
      res.writeHead(code);
      res.end(http.STATUS_CODES[code]);
    };
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    const host = req.headers.host?.toLowerCase().replace(/:\d+$/, "");
    if (!hosts.includes(host)) return fail(403);
    let path = req.url.split("?")[0];
    if (req.method === "POST" && path.startsWith("/forms/")) {
      const action = path.slice(7);
      if (!Object.hasOwn(forms, action) || req.headers["x-sea-form"] !== "1")
        return fail(400);
      try {
        let data = "";
        for await (const chunk of req) {
          data += chunk;
          if (data.length > 16000) return fail(413);
        }
        const body = new URLSearchParams(data);
        if (
          body.get("form_botcheck") ||
          forms[action].some((k) => !body.get(k)?.trim())
        )
          return fail(400);
        for (const k of body.keys())
          if (!forms[action].includes(k) && k !== "form_botcheck")
            return fail(400);
        const result = await fetch(
          new URL("/mail.php?action=" + action, FORM_ORIGIN),
          {
            method: "POST",
            body,
            redirect: "error",
            signal: AbortSignal.timeout(12000),
          },
        );
        if (!result.ok || (await result.json()).status != 1) return fail(502);
        res.writeHead(204);
        res.end();
      } catch {
        fail(502);
      }
      return;
    }
    try {
      await handle(req, res);
    } catch (error) {
      console.error(error);
      if (!res.headersSent) fail(500);
      else res.end();
    }
  })
  .listen(Number(PORT), BIND_ADDRESS, () =>
    console.log("School website listening at http://" + hosts[0] + ":" + PORT),
  );
