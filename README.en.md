<p align="center"><img src="icon-512.png" alt="Cypher logo" width="160"></p>

<p align="center"><a href="README.md">Français</a> · <strong>English</strong></p>

# Cypher

Cypher protects your crypto wallet recovery phrases, your passwords and your backup codes. Everything happens on your device, with no connection, no account and no server.

> **Before you use it for real.** This code has not been audited by a third party. Do a full trial run with an empty wallet. If you lose your key, nobody can recover your data.

## Which tab do I need?

| I want to… | Tab |
| --- | --- |
| Write down my recovery phrase without anyone being able to use it | Create a decoy |
| Get my real phrase back | Recover the original |
| Make sure I copied my decoy correctly | Verify |
| Spread my phrase across several places or people | Share |
| Protect a password, 2FA codes or a text | Secret note |

## Watch the demo

The “Watch the demo” button plays the whole tour automatically, with a fake phrase and on-screen explanations. If a voice is installed on the device, it reads them aloud. You can pause, mute the voice or stop at any time. Typing is blocked during the demo.

## Practice first

The “Practice with a fake phrase” button takes you through the essential steps without risk: create a decoy, verify your copy, recover the original. The phrase is drawn at random, and you can try a wrong key to see what happens.

Never send funds to a practice phrase, and never use your real phrase or your real key there. Practice does not replace a full trial run with an empty wallet.

## The tabs in detail

### Create a decoy

**What it's for.** Your recovery phrase gives access to all your funds. Written as is on paper, it is all a thief needs. Cypher turns it into another phrase that is also valid: the decoy. Anyone who finds it opens an empty wallet, and nothing tells them that another phrase exists.

**How to do it.**

1. Put the device in airplane mode.
2. Enter your phrase (12, 15, 18, 21 or 24 words, in English or French). Accents are optional.
3. Choose a secret key of at least 12 characters, or click “Suggest a strong key”.
4. Confirm the key and create the decoy.
5. Copy the decoy onto paper or metal, or print the sheet. Keep the key somewhere else.

**Tip.** You can leave a small amount in the decoy's wallet to make it more believable.

### Recover the original

**What it's for.** The reverse operation: the decoy and the key give back your real phrase.

**Warning.** A wrong key also gives a valid phrase, with no error message. This is deliberate, so as not to help a thief. Always check that the wallet address is really yours.

**Old decoys.** Tick “CYPHER v1” to read a decoy made with the first version, then make a new one: that format was weak.

### Verify

**What it's for.** A single miscopied word can cost you access to your funds. This tab checks your copy before you rely on it.

**How to do it.** Enter the decoy from your paper copy, then your key and your original phrase. There are three possible answers:

- **Everything matches**: your copy is good.
- **Copying mistake**: Cypher tells you which words to fix.
- **It doesn't match**: the key or the original phrase is wrong.

Your real phrase is never displayed again.

### Share

**What it's for.** A single copy can burn or be stolen. Here, you split your phrase into several parts, and a few of them are enough to rebuild it.

| Parts created | Parts needed | Parts you can lose |
| --- | --- | --- |
| 3 | 2 | 1 |
| 5 | 3 | 2 |
| 7 | 4 | 3 |

Below the number needed, the parts reveal nothing about the phrase.

**Split.** Enter the phrase, choose the number of parts and copy each one onto a separate sheet.

**Rebuild.** Add the parts one at a time, in any order. Cypher rejects a part that is miscopied, duplicated or from a different split.

**The safest way.** Split your decoy rather than your real phrase. Even if the people you trust put their parts together, they will still need your key.

A part has 19, 22, 25, 28 or 31 words. It is not a wallet phrase, and only Cypher can read it: keep a copy of the app with your parts.

### Secret note

**What it's for.** Protecting anything that is not a recovery phrase: 2FA backup codes, a master password, a private key, a safe combination, instructions for your family.

**Encrypt.** Write your text (20,000 characters at most) and choose a key. You get a block that starts with `CYPHER-NOTE-1.`, to copy or save as a file. You can keep it in an email, in the cloud or on a USB stick.

**Decrypt.** Paste the block and enter the key.

**How it differs from a decoy.** An encrypted note is visible: people can tell there is a secret, but cannot read it. And a wrong key shows an error. For a recovery phrase, prefer the decoy.

## Print a sheet

A “Print a sheet” button appears once you have created a decoy, a split or an encrypted note. The sheet contains the numbered words and a QR code; for a note, it contains the encrypted block, with no QR code if it is too long. To read the QR code, scan it with a phone camera and paste the text into Cypher.

- A decoy's sheet is titled “Recovery phrase” and mentions neither a decoy nor Cypher. Untick “Headers and footers” in the print window, otherwise the browser may add the site address.
- A printer may keep a copy of what it prints. Avoid shared or office printers, especially for parts: the printer would see all of them.
- Your original phrase and your key are never printed.

## App language

The button at the top right switches the app between French and English. Nothing is erased, and your choice is remembered on the device. The first time you open it, Cypher follows the browser's language. The app's language does not change the language of your phrase.

## Phrases in French

Cypher recognizes the language of the phrase by itself. The decoy and the parts stay in the same language, and this is essential: the same phrase translated would open a different wallet. Many wallets accept only English: check that yours accepts French.

## Choosing a good key

- All the protection rests on it. The best choice is the 7-word key suggested by the app.
- Avoid dates, first names, quotations and passwords you already use.
- Capital letters, accents and spaces inside the key matter.
- Never keep it with the decoy or the note.

## Install

- **On a website**: publish the contents of the folder over HTTPS (GitHub Pages, Vercel). After the first visit, the app works offline and can be added to the home screen.
- **On a USB stick**: open `index.html` in a recent browser.

## Check that the file is genuine

A fake copy of Cypher could steal your phrases. Before you use it, compare the SHA-256 fingerprint of your `index.html` with this one:

```
dbc53d2b00b52be75497134ece9e61b4ebb0676764baf43f70fd75601f288bad
```

- **Windows** (PowerShell): `Get-FileHash index.html`
- **macOS**: `shasum -a 256 index.html`
- **Linux**: `sha256sum index.html`

If a single character differs (upper and lower case are equivalent), do not use the file. Always read the fingerprint on the official repository, [github.com/MoonRoadx/enigma-demo](https://github.com/MoonRoadx/enigma-demo), never in a README that came with the file.

## What Cypher cannot do

- **Protect you from an infected device.** Spyware reads what you type. Use a clean, offline device.
- **Stop someone from trying keys.** Anyone who has your decoy can test keys and compare the resulting addresses with the blockchain. Each attempt is slowed down, but a weak key will eventually be found.
- **Guarantee that memory is erased.** The screen is cleared after 5 minutes, but close the browser after use.

---

## For developers

### Changing the code

1. Edit `index.html`.
2. Run `node update-csp.mjs`. Without this step, the browser blocks the modified code. The script also updates the fingerprint in both READMEs.
3. Change the version number in `sw.js`, otherwise users keep the old version.

The page's security policy forbids all outgoing connections (`connect-src 'none'`).

The formats below are enough to read the data without the app. Do not change any of their values: existing data would become unreadable.

### Decoy (v2 format)

1. Convert the phrase to BIP-39 entropy (`n` = 16, 20, 24, 28 or 32 bytes) and check the checksum.
2. Secret key: NFKC normalization, leading and trailing spaces removed, UTF-8.
3. `K` = Argon2id(key, salt = `cypher-seed-vault-v2`, memory = 65536 KiB, passes = 6, parallelism = 1, 32 bytes).
4. Split the entropy into two halves `L` and `R`. For `i` from 0 to 9:
   `L, R = R, L xor HMAC-SHA256(K, "v2|" + n + "|" + i + "|" + R)` (HMAC truncated to `n/2` bytes, `n` and `i` in decimal).
5. Convert `L + R` back to a BIP-39 phrase with the word list of the starting phrase. To read a decoy, run the rounds in reverse order.

Test vector:

- Phrase: `abandon` × 11 then `about`
- Key: `correct horse battery`
- Decoy: `mistake lift sure pottery argue ceiling soul museum tooth flavor air rescue`

The salt is fixed, because a decoy has no room to store one.

### Parts

Shamir's secret sharing on the BIP-39 entropy, byte by byte, in GF(256) with the polynomial `0x11b`. Part number `x` is the value of the sharing polynomial at `x`; the secret is its value at 0.

Bytes of a part: `language << 4 | threshold` (language: 1 for English, 2 for French), `x << 4 | total`, random set identifier (4 bytes), data (`n` bytes), then the first 4 bytes of the SHA-256 of everything before. The whole is padded with 0 bits to a multiple of 11, then written with the BIP-39 words of the same language. This format is specific to Cypher and is not compatible with SLIP-39.

### Secret note

`CYPHER-NOTE-1.` followed by the base64url, without `=`, of: salt (16 bytes), IV (12 bytes), ciphertext and GCM tag (16 bytes).

- Key: Argon2id with the same settings as the decoy, but with the note's random salt.
- Encryption: AES-256-GCM, with `CYPHER-NOTE-1.` as associated data.
- Plaintext: UTF-8, then a `0x80` byte, then `0x00` bytes up to a multiple of 64.

### Third-party licenses

Argon2id comes from [hash-wasm](https://github.com/Daninet/hash-wasm) 4.13.0, MIT license, © Dani Biro.

QR codes come from [uqr](https://github.com/unjs/uqr) 0.1.3, MIT license.
