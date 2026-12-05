/** Import approved local image originals using stable numbered placements. */
import {
  access,
  mkdir,
  open,
  readFile,
  rename,
  unlink,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash, randomUUID } from "node:crypto";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lib = path.join(root, "app/lib/brett-portfolio");
const dest = path.join(root, "public/media/portfolio-v2");
const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));
const encode = (value) => JSON.stringify(value, null, 2) + "\n";
const mediaFiles = (assets) =>
  assets.flatMap((asset) => [
    asset.file,
    ...(asset.renditions?.map((rendition) => rendition.file) ?? []),
  ]);

function resolveSlot(slots, raw) {
  const normalized = String(raw ?? "")
    .trim()
    .replace(/^(\d)(?=[a-z.\-]|$)/i, "0$1");
  const input = Object.keys(slots).find(
    (key) => key.toLowerCase() === normalized.toLowerCase(),
  );
  if (!input)
    throw Error(
      "Unknown slot " + normalized + ". Check the numbered image guide.",
    );
  const key = slots[input].aliasTo || input;
  return { input, key, slot: slots[key] };
}

function readSource(raw, ownerOriginal, key) {
  if (!raw) {
    if (ownerOriginal !== true)
      throw Error(
        "Supply a public source or set ownerOriginal to true for " + key,
      );
    return "";
  }
  const url = new URL(raw);
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password
  ) {
    throw Error("Use a public HTTP(S) source for " + key);
  }
  if (
    [
      "mail.google.com",
      "drive.google.com",
      "docs.google.com",
      "sheets.google.com",
      "slides.google.com",
    ].includes(url.hostname) ||
    url.hostname === "gmail.com"
  ) {
    throw Error(
      "Supply a public publisher source or an owner original for " + key,
    );
  }
  return url.href;
}

function requiredText(value, label, key) {
  if (typeof value !== "string" || !value.trim())
    throw Error("Supply " + label + " for " + key);
  return value.trim();
}

function checkEligibility(slot, key, spec, seen) {
  if (slot.kind === "group")
    throw Error(
      "Choose a specific subject in " +
        key +
        ". Options: " +
        slot.subslots.join(", "),
    );
  if (slot.kind === "reference")
    throw Error(
      "Slot " +
        key +
        " is an outbound or editorial source. It accepts no image.",
    );
  if (slot.kind === "editorial")
    throw Error(
      "Slot " +
        key +
        " has no published record. Keep the original with your editorial materials.",
    );
  if (!["primary", "detail", "standalone"].includes(slot.kind))
    throw Error("Unsupported slot type for " + key);
  if (seen.has(key)) throw Error("Duplicate placement in batch: " + key);
  if (spec.permission !== true)
    throw Error(
      "Confirm permission to publish with permission: true for " + key,
    );
  if (!["none", "brett", "adults"].includes(spec.people))
    throw Error(
      "Choose people: none, brett, or adults for " +
        key +
        ". Student pictures are excluded.",
    );
  if (spec.fromVideo === true && spec.frameReusePermission !== true)
    throw Error(
      "A licensed frame requires explicit frameReusePermission for " + key,
    );
  if (key === "01" && spec.people !== "brett")
    throw Error("01 requires a solo Brett portrait.");
  if (key === "02" && spec.people === "none")
    throw Error(
      "02 requires a professional portrait or an identified adult-only event.",
    );
  if (spec.expectedRecord && !slot.targets.includes(spec.expectedRecord))
    throw Error("Slot " + key + " does not belong to " + spec.expectedRecord);
  seen.add(key);
}

async function prepare(spec, slots, seen, specFolder) {
  const { input, key, slot } = resolveSlot(slots, spec.slot);
  checkEligibility(slot, key, spec, seen);
  const file = path.resolve(specFolder, requiredText(spec.file, "file", key));
  const alt = requiredText(spec.alt, "alt text", key);
  const caption = requiredText(spec.caption, "caption", key);
  const credit = requiredText(spec.credit, "credit", key);
  const source = readSource(spec.source, spec.ownerOriginal, key);
  const position = spec.position || "50% 50%";
  if (!/^(?:center|(?:100|[0-9]{1,2})% (?:100|[0-9]{1,2})%)$/.test(position))
    throw Error("Supply focal point as two percentages for " + key);
  const meta = await sharp(file).metadata();
  if (
    !["jpeg", "png", "webp", "tiff", "heif", "avif"].includes(meta.format) ||
    (meta.pages || 1) > 1
  ) {
    throw Error("Use a single, original image for " + key);
  }
  const full = await sharp(file)
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 88 })
    .toBuffer({ resolveWithObject: true });
  const id =
    key === "01"
      ? "portrait"
      : key === "02"
        ? "professional-at-work"
        : "slot-" + key.toLowerCase().replaceAll(".", "-");
  const hash = createHash("sha256")
    .update(full.data)
    .digest("hex")
    .slice(0, 16);
  const prefix = id + "-" + hash;
  const files = [
    { name: prefix + ".webp", data: full.data, width: full.info.width },
  ];
  for (const width of [480, 800, 1280].filter((w) => w < full.info.width)) {
    const data = await sharp(full.data)
      .resize({ width })
      .webp({ quality: 85 })
      .toBuffer();
    files.push({ name: prefix + "-" + width + ".webp", data, width });
  }
  const url = (name) => "/media/portfolio-v2/" + name;
  const asset = {
    id,
    file: url(files[0].name),
    width: full.info.width,
    height: full.info.height,
    alt,
    caption,
    credit,
    source,
    position,
    license: typeof spec.license === "string" ? spec.license.trim() : "",
    ownerOriginal: spec.ownerOriginal === true,
    people: spec.people,
    permission: true,
    renditions: files
      .map((f) => ({ width: f.width, file: url(f.name) }))
      .sort((a, b) => a.width - b.width),
  };
  return { input, key, slot, asset, files };
}

async function persist(changes) {
  const token = randomUUID();
  const written = [];
  try {
    for (const change of changes) {
      change.temp = change.file + "." + token + ".tmp";
      await writeFile(change.temp, change.after);
    }
    for (const change of changes) {
      await rename(change.temp, change.file);
      written.push(change);
    }
  } catch (error) {
    for (const change of written.reverse()) {
      await writeFile(change.temp, change.before);
      await rename(change.temp, change.file);
    }
    throw error;
  } finally {
    for (const change of changes)
      if (change.temp) await unlink(change.temp).catch(() => {});
  }
}

async function main() {
  const input = process.argv[2];
  if (!input)
    throw Error("Pass a JSON specification or an array of specifications.");
  const specFile = path.resolve(input);
  const data = await readJson(specFile);
  const batch = Array.isArray(data) ? data : [data];
  if (!batch.length) throw Error("The batch has no images.");
  await mkdir(dest, { recursive: true });
  const lockPath = path.join(lib, ".media-intake.lock");
  const lock = await open(lockPath, "wx").catch((error) => {
    if (error.code === "EEXIST")
      throw Error("Image intake is active. Retry when it finishes.");
    throw error;
  });
  try {
    const names = ["media", "records", "slots"];
    const changes = await Promise.all(
      names.map(async (name) => {
        const file = path.join(lib, name + ".json");
        return { name, file, before: await readFile(file, "utf8") };
      }),
    );
    const [media, records, slots] = changes.map((c) => JSON.parse(c.before));
    const previousFiles = mediaFiles(media);
    const byId = new Map(records.map((record) => [record.id, record]));
    const seen = new Set();
    const prepared = [];
    for (const spec of batch)
      prepared.push(await prepare(spec, slots, seen, path.dirname(specFile)));
    for (const { key, slot, asset, files } of prepared) {
      for (const target of slot.targets) {
        const record = byId.get(target);
        if (!record)
          throw Error("Missing public record " + target + " for " + key);
        record.mediaSlots ??= {};
        record.mediaSlots[key] = asset.id;
        if (slot.kind === "primary") record.media = asset.id;
      }
      const i = media.findIndex((item) => item.id === asset.id);
      if (i < 0) media.push(asset);
      else media[i] = asset;
      slot.current = asset.id;
      for (const entry of Object.values(slots))
        if (entry.aliasTo === key) entry.current = asset.id;
      for (const file of files) {
        const target = path.join(dest, file.name);
        try {
          await access(target);
        } catch {
          await writeFile(target, file.data, { flag: "wx" });
        }
      }
    }
    const usedIds = new Set([
      ...Object.values(slots).map((slot) => slot.current),
      ...records.flatMap((record) => [
        record.media,
        ...Object.values(record.mediaSlots ?? {}),
      ]),
    ]);
    const activeMedia = media.filter((asset) => usedIds.has(asset.id));
    const retainedFiles = new Set(mediaFiles(activeMedia));
    for (const [i, value] of [activeMedia, records, slots].entries())
      changes[i].after = encode(value);
    await persist(changes);
    for (const file of new Set(previousFiles)) {
      if (
        retainedFiles.has(file) ||
        path.posix.dirname(file) !== "/media/portfolio-v2"
      )
        continue;
      await unlink(path.join(dest, path.posix.basename(file))).catch(
        (error) => {
          if (error.code !== "ENOENT") throw error;
        },
      );
    }
    for (const { input, key, asset } of prepared)
      console.log(
        input + (input === key ? "" : " (" + key + ")") + " → " + asset.id,
      );
    console.log("Rebuild to display the approved media.");
  } finally {
    await lock.close();
    await unlink(lockPath);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
