// last-message-poem — make.fun program/v1 entry
// "A Poem for the Last Message You Never Sent"
// (u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
//
// The program is fully deterministic: the finished poem is embedded below
// and written verbatim to /output/entry.txt. No clock, no randomness,
// no network, no extra files. Two runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `You Know the One

You know the one. Don't pretend you don't.
Two in the morning, the phone lit like a small moon
in your hands, your thumb above the arrow,
the message already written, already true:
I'm sorry. I miss you. I never stopped.

You read it once. You read it twice. You felt
the whole of it lean forward, asking to go —
and then the other thing, the fear, the too-late,
pull it back, the way a hand pulls back from flame.

You pressed delete. You watched each word go out
like lights down a hallway, one by one,
until the screen was dark, and your face was dark,
and the room was only breathing.

But the words didn't die. They only moved —
into your thumb, into the shape of them.
Three new phones, two new cities, they came along,
quiet as a seed. And they will outlive
the love that wrote them. That is the mercy
of the unsent: what we could not send,
we could not lose. You know the one.
It is still there. It is still true.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");
