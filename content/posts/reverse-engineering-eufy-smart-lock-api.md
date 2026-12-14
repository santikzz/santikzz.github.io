---
title: Reverse engineering the eufy app to build a smart lock API
date: 2026-12-14
summary: eufy has no public API for its smart locks. I took the Android app apart, found how it manages door codes, and built eufylib so the backoffice can do it for me.
tags: [reverse-engineering, smart-lock, typescript, iot]
---

The front door of our coworking space has a eufy smart lock. Every member gets a PIN. Memberships are monthly, and members pay between the 1st and the 10th. If someone hasn't paid by the 10th, their code should stop working. When they pay, it should work again.

For a while, that meant opening the eufy app on my phone, finding each person and deleting their code by hand, every month. It's an easy job to forget, and forgetting it means either a free desk for someone who didn't pay or a paying member standing outside with a dead code.

The backoffice already knows who paid. It just had no way to talk to the lock, and eufy doesn't publish an API or an SDK for its locks. So I made one.

## What I needed

The backoffice had to create a person with a PIN, delete a person, and set when their code works. Reading who opened the door and when would be a bonus.

The lock is a Smart Lock S230 (T8510P). It's a Wi-Fi model with no hub. The eufy app already does everything on that list, so the commands exist. They just aren't documented, and the best documentation I had was the app itself.

## Taking the app apart

An Android app ships as an APK, which is a ZIP file. I downloaded the eufy Security APK from APKMirror and ran it through [apktool](https://apktool.org/) to unpack the resources and the manifest. The Java and Kotlin code sits in `classes*.dex` files, and [jadx](https://github.com/skylot/jadx) decompiles those back to something close to the original source. The low-level parts ship as native `.so` libraries, and those need a disassembler. I used IDA Pro for the native code and REA (reverse engineer anything) to search the decompiled output and trace a feature from a screen down to the network.

The toolchain:

```
eufy-security.apk
    ├── apktool d  →  AndroidManifest.xml, res/, smali/
    ├── jadx       →  7000+ Java/Kotlin files
    ├── hermes-dec →  React Native Hermes bytecode → JavaScript
    └── lib/*.so   →  IDA Pro  →  pseudocode
```

The lock feature is not in plain Java. It ships as React Native Hermes bytecode bundles in the APK's asset pack. jadx handles the DEX files, but the schedule screens, user management and cloud calls live in `RN_ANDROID_SEC_SETTING.hbc`. [hermes-dec](https://nicolo.dev/en/reversing-react-native-hermes/) turns the Hermes bytecode back into something readable.

The endpoint registry fell out of the hermes disassembly:

```js
// from RN_ANDROID_SEC_SETTING.hasm, the SLNetPath registry
{
  'saveOrUpdatePw':     'v3/app/device/password/save_or_update',
  'addLockUser':        'v3/app/device/local_user/add',
  'updateUserInfo':     'v3/app/device/local_user/update',
  'deleteLockUser':     'v3/app/device/user/delete',
  'getDevsParams':      'v3/app/get_devs_params',
  'uploadDevsParams':   'v3/app/upload_devs_params',
}
```

The native `.so` files handle the P2P transport and encryption, and not all of them belong to the lock. `libThingP2PSDK.so` is Tuya's P2P SDK, and the jadx output references it from camera classes under `com.thingclips`. Its crypto dispatcher in IDA still shows how these stacks pick a cipher:

```c
// libThingP2PSDK.so!sts_crypto_encrypt, Hex-Rays output, cleaned up
int64_t sts_crypto_encrypt(int *ctx, void *in, int len, void *out, int *out_len) {
  if (!len || !ctx || !in || !out || !*out_len)
    return -5;  // invalid args

  switch (*ctx) {
    case 0:  memcpy(out, in, len); *out_len = len; return 0;  // no encryption
    case 3:  return sts_crypto_aes_gcm_encrypt(ctx);
    case 4:  return sts_crypto_chacha_poly_encrypt(ctx);
    default: return sts_crypto_aes_cbc_encrypt(ctx);
  }
}
```

A field in the session context selects AES-GCM, ChaCha20-Poly1305 or AES-CBC. The lock's own transport lives in `libeufy_link.so`. I didn't reverse that one, because eufy-security-client already has a working P2P stack for eufy devices.

What worked best was picking one action in the app and tracing it all the way down. Find the "add user" screen, find the method its button calls, and follow the calls until something leaves the phone. A few traces like that gave me the shape of the system:

1. The app logs in to the eufy cloud with the account email and password. eufy can ask for a 2FA code or a captcha on the way.
2. Commands like "add user", "change PIN" and "set schedule" go to the lock itself, over a peer-to-peer session that the cloud helps set up.
3. After the lock accepts a schedule, the app saves a second copy of it to the cloud with an HTTP call to `v3/app/device/password/save_or_update`. The user list in the app reads that copy, not the lock.

I also found that I wasn't the first person down this road. [eufy-security-client](https://github.com/bropat/eufy-security-client), an open-source TypeScript library by bropat, already handles the login, the P2P session and most lock commands. Writing my own version of the P2P encryption would have taken weeks and gained nothing. So I built on top of the library and used the decompiled app as the reference to check it against.

### What bropat's library doesn't do

eufy-security-client is built for cameras and doorbells. Lock support exists, but it's missing some parts that the eufy app does:

| What | eufy-security-client | eufylib adds |
|------|---------------------|--------------|
| Cloud schedule copy | Sends schedule to the lock only | Writes both: the lock and the `v3` cloud endpoint the app uses |
| Confirmation | Returns after the command is sent | Waits for the lock's `user added` or `user error` event |
| hexWeek encoding | Drops the leading zero for weeks < 0x10 | Patches the helper until the fix is upstream |
| REST API | None | Bearer-token API with rate limiting and a user/history cache |
| CLI | None | Interactive shell with live events |
| Duplicate names | No guard | Refuses to rename or delete when the name matches more than one person |

The decompiled app was the reference for all of this. When I saw the app call `v3/app/device/password/save_or_update` after every schedule change, I knew the library was missing that call.

## The proof of concept

The PoC was one script: log in, connect to the lock, add a test user with a PIN, try the PIN on the keypad, set a schedule, delete the user. Getting that loop to run proved the idea. It also showed me every place where the library and the app don't agree.

### Schedules are hex

The lock stores a schedule as five hex strings. Here is "Monday to Friday, 09:00 to 18:00":

```json
{
  "startDay": "00000000",
  "endDay": "ffffffff",
  "startTime": "0900",
  "endTime": "1200",
  "week": "3e"
}
```

`week` is a bitmask with Sunday as bit 0, so Monday to Friday is `0b0111110`, or `3e`. The times are one hex byte for the hour and one for the minute. That makes `0900` look correct by accident, while 18:00 becomes `1200`. Dates use the same trick with a little-endian year, so 2026-12-31 is `ea070c1f`. `00000000` and `ffffffff` mean "no start date" and "no end date".

Nothing in the app explains this format, so eufylib hides it behind a small type and converts at the edge:

```ts
type Schedule =
  | { type: "always" }
  | { type: "range"; from: string; until: string }
  | { type: "weekly"; days: Day[]; start: string; end: string };
```

### The bug that ate Mondays

A schedule for Monday only reaches the lock with no days in it.

Monday alone is `0b10`, which is `2` in hex. eufy-security-client 4.1.0 writes it as the single digit `2`, and its payload encoder then drops the odd digit. Any week that uses only Sunday to Wednesday is below `0x10` and breaks the same way.

Until the library fixes it, eufylib patches the helper at load time:

```ts
// eufy-security-client 4.1.0 writes a week below 0x10 as one hex digit, and its encoder then drops it:
// a "monday only" schedule would reach the lock without days. Pad it until the client fixes it
const clientUtils = require(join(dirname(require.resolve("eufy-security-client")), "http", "utils.js"));
const hexWeek = clientUtils.hexWeek;
clientUtils.hexWeek = (schedule: unknown) => String(hexWeek(schedule)).padStart(2, "0");
```

Patching a dependency at runtime is ugly, but the package pins eufy-security-client to exactly 4.1.0, and the comment says when to remove the patch.

### Two copies of every schedule

The library sends the schedule to the lock, and the lock enforces it, even when it's offline. But the library never writes the cloud copy, so the eufy app keeps showing the old schedule. The door does the right thing while the app says otherwise to the next person who opens it.

eufylib writes both. After the lock confirms, it calls the same `v3` endpoint the app uses, with the old `v1` endpoint as a fallback for older accounts. If the cloud write fails, the change still counts, because the lock already obeys, and the reply carries a warning to save the schedule again.

### Sent isn't done

A command that left my machine isn't a command the lock applied. The lock reports back with events like `user added` or `user error`, so every change in eufylib waits for that event before it returns. If it doesn't come in time, the change fails with the kind `unconfirmed`, which means "it may still happen, read the user list before you retry". A blind retry can add the same person twice, and the client matches users by exact name, so two people with one name can't be told apart.

## The result

[eufylib](https://github.com/santikzz/eufylib) manages the people, PINs and schedules of the lock. You can use it as a TypeScript library, a REST API or a CLI. It logs in like the phone app does, so it needs no hub, no bridge and no database.

As a library:

```ts
import { EufyLib } from "eufylib";

const eufy = await EufyLib.open({ username, password, country: "US" }, "./data", console.error);
const login = await eufy.login();
if (login.status !== "connected") throw new Error(`eufy wants: ${login.status}`);

const lock = await eufy.lock();
const { user } = await lock.addUser("Jane Roe", "482913", {
  type: "range",
  from: "2026-12-01T00:00",
  until: "2026-12-31T23:59",
});
```

The backoffice uses the REST API, which runs in Docker on the same private network. It runs one lock task at a time and keeps a cache of users and access history that refreshes every 5 minutes. Creating a member looks like this:

```sh
curl -X POST -H "Authorization: Bearer $API_TOKEN" http://127.0.0.1:8090/users \
  -d '{ "name": "Jane Roe", "schedule": { "type": "always" } }'
```

Without a `pin`, the service makes a random 6-digit one. The reply is the only place the PIN ever appears, so the backoffice saves it and sends it to the member. eufylib doesn't store or log PINs.

The monthly rule is now a daily job in the backoffice:

```ts
const api = "http://127.0.0.1:8090";
const headers = { authorization: `Bearer ${process.env.API_TOKEN}` };

export async function lockOutUnpaid(members: Member[]) {
  const today = new Date();
  if (today.getDate() <= 10) return; // members pay from the 1st to the 10th

  const month = today.toISOString().slice(0, 7); // "2026-12"
  const schedule = { type: "range", from: `${month}-01T00:00`, until: `${month}-10T23:59` };

  for (const member of members.filter((m) => !m.paidThisMonth && m.lockUserId)) {
    // one at a time: each change waits for the lock to confirm
    await fetch(`${api}/users/${member.lockUserId}/schedule`, {
      method: "PUT",
      headers,
      body: JSON.stringify(schedule),
    });
  }
}
```

The job doesn't delete anyone. It gives each unpaid member a schedule that ended on the 10th, so the lock keeps their PIN but the keypad rejects it. When they pay, the backoffice sets the schedule back to `{ "type": "always" }`, and the same PIN works again.

The CLI shows the same users the eufy app does, plus the expired and orphaned entries the app hides:

```
$ npm run cli
eufy> users
id    name      type    pins  fingerprints  access
0001  Owner     owner   1     2             always
0007  Jane Roe  normal  1     0             mon tue wed thu fri 09:00-18:00
0010  John Doe  normal  1     1             always
0024  John Doe  normal  1     0             from 2026-10-01T00:00 until 2026-10-31T23:59
0030  Guest     normal  1     0             from 2026-12-14T09:00 until 2026-12-14T18:00
```

The two `John Doe` entries show why duplicate names are a problem. The app hides the expired one, so the name looks unique there. Commands that take an id refuse to touch either entry, and a delete by name asks first:

```
eufy> delete "John Doe"
2 users named John Doe. Delete ALL of them? [y/n] y
Deleted 2 users named John Doe.
```

## What it can't do

eufylib can't add fingerprints. The lock enrolls a fingerprint only at its own sensor, so there's no remote way to do it. eufylib shows how many fingerprints each person has, and deleting a person removes theirs. For a coworking door, PINs are enough.

A few other limits are worth knowing before you use it:

- The lock doesn't report its time zone. If its clock drifts, schedules start and end at the wrong time. Opening the lock in the eufy app resyncs the clock.
- Admin users are read only. Change them in the app.
- eufy is moving to a new cloud, and eufy-security-client talks to the old one. When eufy shuts the old one down, this stops working, probably without warning.

The API token is also a key to the door, because whoever holds it can add a PIN or unlock. Keep the API on loopback or a private network.

The code is MIT licensed and [on GitHub](https://github.com/santikzz/eufylib). I've only tested it on the S230. Other eufy Wi-Fi locks use the same commands in eufy-security-client, so it may work on yours, but try every change on a door you can still open with a key.
