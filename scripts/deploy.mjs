// Construye el sitio y lo sube al servidor.
//
// Uso:
//   CLRS_SERVER=usuario@servidor CLRS_KEY=ruta/de/la/llave npm run deploy
//
// Cada versión va a su carpeta y, cuando está completa, pasa a ser la que se ve. Así nadie ve el sitio a medias, y para volver
// a la anterior basta con cambiar un enlace. En el servidor quedan las tres últimas.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const FOLDER = "/srv/clrs-website";
const KEPT = 3;

const { CLRS_SERVER: server, CLRS_KEY: key } = process.env;

if (!server) {
    console.error("Falta decir a qué servidor: CLRS_SERVER=usuario@servidor.");
    process.exit(2);
}

const run = (command, args, options = {}) => execFileSync(command, args, { cwd: ROOT, stdio: ["ignore", "inherit", "inherit"], ...options });
const commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: ROOT, encoding: "utf8" }).trim();
const time = new Date().toISOString().replace(/\D/gu, "").slice(0, 14);
const release = `${FOLDER}/releases/${time}-${commit}`;

run(process.execPath, ["node_modules/astro/bin/astro.mjs", "build"], { env: { ...process.env, ASTRO_TELEMETRY_DISABLED: "1" } });
if (!existsSync(new URL("../dist/index.html", import.meta.url))) { throw new Error("No se construyó la página de inicio."); }

const files = execFileSync("tar", ["-czf", "-", "-C", "dist", "."], { cwd: ROOT, maxBuffer: 2 ** 30 });
const receive = [
    "set -e", `mkdir ${release}`, `tar -xzf - --no-same-owner -C ${release}`, `chmod -R u=rwX,go=rX ${release}`, `test -f ${release}/index.html`,
    `ln -sfn ${release} ${FOLDER}/next`, `mv -T ${FOLDER}/next ${FOLDER}/current`,
    `ls -1d ${FOLDER}/releases/* | head -n -${KEPT} | xargs -r rm -r`
].join(" && ");
const { status } = spawnSync("ssh", [...key ? ["-i", key, "-o", "IdentitiesOnly=yes"] : [], "-o", "BatchMode=yes", server, receive],
    { input: files, stdio: ["pipe", "inherit", "inherit"] });

if (status !== 0) { throw new Error("No se pudo subir. El sitio sigue como estaba."); }
console.log(`Subido: ${release}`);
