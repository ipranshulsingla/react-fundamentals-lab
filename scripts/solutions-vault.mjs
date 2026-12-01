// Encrypts / decrypts the reference solutions so learners can't peek.
//
//   npm run solutions:unlock   decrypt solutions.vault into solutions/ (asks for the password)
//   npm run solutions:lock     encrypt solutions/ into solutions.vault (mentors, after editing)
//
// The password can also come from the SOLUTIONS_PASSWORD environment variable.
// Encryption: scrypt key derivation + AES-256-GCM (Node's built-in crypto, no extra tools).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import zlib from 'node:zlib';

const DIR = 'solutions';
const VAULT = 'solutions.vault';
const MAGIC = 'RFLVAULT1';

function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? listFiles(p) : e.name === '.DS_Store' ? [] : [p];
  });
}

function askPassword(prompt) {
  if (process.env.SOLUTIONS_PASSWORD) return Promise.resolve(process.env.SOLUTIONS_PASSWORD);
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => rl.output.write(s.startsWith(prompt) ? s : '');
    rl.question(prompt, (answer) => {
      rl.close();
      process.stdout.write('\n');
      resolve(answer);
    });
  });
}

const deriveKey = (password, salt) => crypto.scryptSync(password, salt, 32, { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });

async function lock() {
  if (!fs.existsSync(DIR)) throw new Error(`No ${DIR}/ folder to encrypt.`);
  const files = Object.fromEntries(
    listFiles(DIR)
      .sort()
      .map((f) => [path.relative(DIR, f).split(path.sep).join('/'), fs.readFileSync(f, 'utf8')]),
  );
  const password = await askPassword('Password to encrypt solutions: ');
  if (!process.env.SOLUTIONS_PASSWORD && (await askPassword('Repeat password: ')) !== password) {
    throw new Error('Passwords did not match.');
  }
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', deriveKey(password, salt), iv);
  const body = Buffer.concat([cipher.update(zlib.gzipSync(JSON.stringify(files))), cipher.final()]);
  fs.writeFileSync(VAULT, Buffer.concat([Buffer.from(MAGIC), salt, iv, cipher.getAuthTag(), body]));
  console.log(`🔒 Encrypted ${Object.keys(files).length} files into ${VAULT}`);
}

async function unlock() {
  if (!fs.existsSync(VAULT)) throw new Error(`${VAULT} not found.`);
  const buf = fs.readFileSync(VAULT);
  if (buf.subarray(0, MAGIC.length).toString() !== MAGIC) throw new Error(`${VAULT} is not a solutions vault.`);
  let o = MAGIC.length;
  const salt = buf.subarray(o, (o += 16));
  const iv = buf.subarray(o, (o += 12));
  const tag = buf.subarray(o, (o += 16));
  const password = await askPassword('Solutions password: ');
  let files;
  try {
    const decipher = crypto.createDecipheriv('aes-256-gcm', deriveKey(password, salt), iv);
    decipher.setAuthTag(tag);
    files = JSON.parse(zlib.gunzipSync(Buffer.concat([decipher.update(buf.subarray(o)), decipher.final()])));
  } catch {
    throw new Error('Wrong password (or the vault file is damaged).');
  }
  for (const [rel, content] of Object.entries(files)) {
    const target = path.join(DIR, rel);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
  console.log(`🔓 Restored ${Object.keys(files).length} files into ${DIR}/ (this folder is git-ignored).`);
}

function ensure() {
  if (!fs.existsSync(DIR) || listFiles(DIR).length === 0) {
    console.error(`\n${DIR}/ is locked. Run "npm run solutions:unlock" first (mentors only).\n`);
    process.exit(1);
  }
}

const commands = { lock, unlock, ensure };
const cmd = commands[process.argv[2]];
if (!cmd) {
  console.error('Usage: node scripts/solutions-vault.mjs <lock|unlock|ensure>');
  process.exit(1);
}
Promise.resolve(cmd()).catch((e) => {
  console.error(`✖ ${e.message}`);
  process.exit(1);
});
