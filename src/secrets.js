export const DEFAULT_SECRET_LENGTH = 32;
export const MIN_SECRET_LENGTH = 4;
export const MAX_SECRET_LENGTH = 256;

const API_FIRST_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.";
const API_REST_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.~-";

const PWD_LOWER = "abcdefghijklmnopqrstuvwxyz";
const PWD_UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const PWD_DIGITS = "0123456789";
const PWD_SPECIAL = "_.!@^*#+=?-";
const PWD_ALL = PWD_LOWER + PWD_UPPER + PWD_DIGITS + PWD_SPECIAL;

export function parseSecretLength(value = DEFAULT_SECRET_LENGTH) {
  const num = typeof value === "number" ? value : Number(String(value).trim());
  if (!Number.isInteger(num) || num < MIN_SECRET_LENGTH || num > MAX_SECRET_LENGTH) {
    throw new Error(
      `Secret length must be an integer between ${MIN_SECRET_LENGTH} and ${MAX_SECRET_LENGTH}`,
    );
  }
  return num;
}

export function generateApiToken(length = DEFAULT_SECRET_LENGTH) {
  const len = parseSecretLength(length);
  const chars = new Array(len);
  chars[0] = pickChar(API_FIRST_CHARS);
  for (let i = 1; i < len; i++) {
    chars[i] = pickChar(API_REST_CHARS);
  }
  return chars.join("");
}

export function generatePassword(length = DEFAULT_SECRET_LENGTH) {
  const len = parseSecretLength(length);
  const chars = [
    pickChar(PWD_LOWER),
    pickChar(PWD_UPPER),
    pickChar(PWD_DIGITS),
    pickChar(PWD_SPECIAL),
  ];
  for (let i = chars.length; i < len; i++) {
    chars.push(pickChar(PWD_ALL));
  }
  shuffleInPlace(chars);
  return chars.join("");
}

function randomIndex(max) {
  const limit = 256 - (256 % max);
  const buf = new Uint8Array(1);
  while (true) {
    globalThis.crypto.getRandomValues(buf);
    if (buf[0] < limit) {
      return buf[0] % max;
    }
  }
}

function pickChar(alphabet) {
  return alphabet[randomIndex(alphabet.length)];
}

function shuffleInPlace(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
}
