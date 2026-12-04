import crypto from "node:crypto";
import fs from "node:fs";

const sessionSecret = crypto.randomBytes(48).toString("base64url");
const yazdanPassword =
  crypto.randomBytes(18).toString("base64url") + crypto.randomBytes(4).toString("hex");
const elhamPassword =
  crypto.randomBytes(18).toString("base64url") + crypto.randomBytes(4).toString("hex");

fs.mkdirSync(".credentials", { recursive: true });

const credentials = {
  generatedAt: new Date().toISOString(),
  note: "LOCAL ONLY — gitignored. Change passwords after first login. Never commit.",
  yazdan: {
    username: "yazdan",
    password: yazdanPassword,
    role: "super_admin",
  },
  elham: {
    username: "elham",
    password: elhamPassword,
    role: "content_manager",
  },
};

fs.writeFileSync(
  ".credentials/admin-initial.json",
  `${JSON.stringify(credentials, null, 2)}\n`,
  { mode: 0o600 },
);

const env = [
  'DATABASE_URL="mysql://root@localhost:3306/mabaderang"',
  `SESSION_SECRET="${sessionSecret}"`,
  "UPLOAD_MAX_BYTES=5242880",
  "",
].join("\n");

fs.writeFileSync(".env", env);

console.log("Created .env and .credentials/admin-initial.json");
console.log(`yazdan password length: ${yazdanPassword.length}`);
console.log(`elham password length: ${elhamPassword.length}`);
