import { listProfiles, readProfile, writeProfile, deleteProfile, readDotEnv, writeDotEnv } from "./profiles.js";
import { validate } from "./validate.js";
import { encrypt, decrypt } from "./crypto.js";
const args = process.argv.slice(2);
const cmd = args[0];
function help() {
    console.log(`envm — env manager

Commands:
  init                       create .envm dir
  create <name>              save current .env as profile
  use <name>                 switch .env to profile
  list                       list profiles
  delete <name>              delete profile
  validate                   check .env vs .env.example
  encrypt <file> <password>  encrypt file
  decrypt <file> <password>  decrypt file`);
}
switch (cmd) {
    case "init": {
        const { mkdirSync, existsSync } = await import("node:fs");
        if (!existsSync(".envm"))
            mkdirSync(".envm", { recursive: true });
        console.log("Initialized .envm/");
        break;
    }
    case "create": {
        const name = args[1];
        if (!name) {
            console.error("Usage: create <name>");
            process.exit(1);
        }
        writeProfile(name, readDotEnv());
        console.log(`Profile "${name}" created`);
        break;
    }
    case "use": {
        const name = args[1];
        if (!name) {
            console.error("Usage: use <name>");
            process.exit(1);
        }
        writeDotEnv(readProfile(name));
        console.log(`Switched to "${name}"`);
        break;
    }
    case "list": {
        const profiles = listProfiles();
        for (const p of profiles)
            console.log(p);
        console.log(`Total: ${profiles.length}`);
        break;
    }
    case "delete": {
        deleteProfile(args[1]);
        console.log("Deleted");
        break;
    }
    case "validate": {
        const r = validate();
        if (r.missing.length)
            console.log("Missing:", r.missing.join(", "));
        if (r.extra.length)
            console.log("Extra:", r.extra.join(", "));
        console.log(r.ok ? "OK" : "FAIL");
        process.exit(r.ok ? 0 : 1);
    }
    case "encrypt": {
        const file = args[1];
        const password = args[2];
        const { readFileSync, writeFileSync } = await import("node:fs");
        const plain = readFileSync(file, "utf8");
        writeFileSync(file + ".enc", encrypt(plain, password));
        console.log(`Encrypted -> ${file}.enc`);
        break;
    }
    case "decrypt": {
        const file = args[1];
        const password = args[2];
        const { readFileSync, writeFileSync } = await import("node:fs");
        const blob = readFileSync(file, "utf8");
        writeFileSync(file.replace(/\.enc$/, ""), decrypt(blob, password));
        console.log("Decrypted");
        break;
    }
    default:
        help();
}
