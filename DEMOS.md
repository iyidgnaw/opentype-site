# OpenType demo recording scripts

Four demos for the landing page, recorded against **OpenType 1.2.0** on this
Mac. Everything below is checked against the app's source (`Sources/OpenType`,
`sidecar/`) and `USER_GUIDE.md`, not guessed — where behavior needed live
verification, the note says so explicitly.

**Record everything with the interface language set to English**
(`Settings → General → Interface language → English`). A Chinese pass can be
recorded later off these same scripts — the spoken lines, beats and setup are
language-independent; only that one toggle and the words you speak change.

Do not touch `index.html` / `styles.css` / `i18n.js` — that's a separate,
parallel task. This file is the shooting script only.

**Revision history, so the reasoning behind the current shape is legible:**
1. First pass built the main hero video around the correction-and-remember
   loop. Wrong — that's a Transcribe-only feature, and scoping the hero to it
   sells one mode as if it were the whole product.
2. Second pass moved the loop out but still gave it 3 of 5 beats (setup,
   correction, and the closing "proof it stuck" callback), with Agent sitting
   fourth. Still a correction-loop video that visits the other modes.
3. **This pass: the hero is three weighted acts — Transcribe (shortest), Ask
   (middle), Agent (the climax, longest, strongest ending) — connected by two
   visible mode-switch beats.** The correction loop lives entirely in the
   Transcribe short clip now, not in the hero at all, not even trimmed down.
   See Demo 1's "Two decisions" section for why, spelled out rather than
   silently resolved.

This pass also folds in the recording tool decision: **Screen Studio**, not
QuickTime. That changes what "must be visible" can mean in practice — see the
Screen Studio setup below and the per-act shot list in Demo 1.

---

## Before you record anything (applies to all four)

- **App**: OpenType.app running from `/Applications`, version 1.2.0, sidecar
  healthy (menu bar popover shows no connection warning).
- **Interface language**: `Settings → General → Interface language → English`.
- **Hotkey preset**: leave it on the default, **Left Option** (`Settings →
  Shortcut → Launch shortcut`). It shows as "Hold ⌥ to talk" in the UI and
  every beat below assumes it. If you use a different preset, the physical
  gesture in each beat is the same shape — hold to talk, double-tap for
  hands-free, hold + tap Tab to cycle mode — just substitute your key.
- **Menu bar icon visible**, and it's the only unfamiliar icon up there you'd
  mind being seen — the full menu bar will be in frame for the hero video.
- **Display**: run at a resolution that lets you crop cleanly to 16:9 later
  (see Recording mechanics). Don't scale the display to something tiny to
  "fit more" — text in Settings and in the recognized-text overlay needs to
  stay legible after a 16:9 crop and a later downscale for the page.
- **Do not reduce transparency/motion** in macOS Accessibility settings for
  this recording — the panels' real motion (the listening pill, the morph
  into a result card, the mode badge flipping) is part of what sells the
  product.
- **Clean state before every take**: quit any apps you don't want visible,
  close unrelated browser tabs, and check the target app's window for
  anything personal (real file names, other people's names, prior chat
  history) before you hit record. See "What to avoid capturing" at the end.

### Screen Studio settings (all four recordings)

The owner is recording in **Screen Studio**. Three things about it that
matter specifically for this app and are worth getting right before the
first take, not discovered mid-edit:

- **Turn off `Settings › Editing › Create initial zooms automatically`.**
  Screen Studio's auto-zoom is driven by mouse clicks, and this product is
  almost entirely keyboard and voice — holding ⌥ and speaking, tapping Tab to
  switch modes. There's nothing for a click-driven auto-zoom to anchor to; left
  on, it will invent zooms wherever the cursor happened to be sitting, which
  is not where the actual action is. Every zoom in the edit gets placed by
  hand afterward instead — see the per-act shot lists below.
- **There is no manual "zoom now" shortcut to press during recording.**
  It's an open, unshipped feature request on Screen Studio's own board — don't
  plan around it. Record clean, at full frame, and add every zoom in the
  editor afterward, using the shot lists below as the plan for where.
- **Turn on key display** (Screen Studio shows the keys being pressed as an
  on-screen overlay). Do this one deliberately, not as a default left alone —
  it is the single highest-value setting for this product specifically.
  OpenType's whole interaction is otherwise invisible: nothing on screen shows
  that ⌥ is being held, or that Tab was the key that just changed the mode.
  With key display on, the hero's entire idea — one hotkey, three modes,
  switched with Tab — reads without narration. Without it, a viewer just sees
  a pill appear and change for no visible reason.
- **The cursor no longer carries meaning.** With auto-zoom off (nothing
  click-driven to track) and key display on (the keyboard is doing the
  explaining), a mouse cursor drifting around while you talk is pure
  distraction — Screen Studio also smooths and enlarges the cursor, so any
  drift reads as more deliberate than it is. Park it and leave it during every
  hold-and-speak beat; it's fine, expected even, to move it with purpose for
  a real click (opening Settings, opening the Agent tab, opening Finder).
  Each act below says where to rest it.

Each demo below lists its own additional setup on top of this.

---

## Demo 1 — Main hero video (16:9, with sound, click-to-play)

**Target duration: ~80–100 seconds, weighted roughly 10 / 15 / 50+.** One
continuous, honest session, one hotkey, three modes, one gesture to move
between them. The thing a stranger has to walk away understanding: the same
held key transcribes, answers, and delegates — it isn't three separate tools
wearing one icon. Three acts, deliberately unequal:

| | Act 1 — Transcribe | Act 2 — Ask | Act 3 — Agent |
|---|---|---|---|
| Weight | shortest, ~10s | middle, ~15s | **the climax — longest, ~45–55s edited, strongest ending** |
| Job | feel almost instant | a question worth asking out loud | a real task, a real step log, a real visible result |

Connected by two **mode-switch beats** — the connective tissue, not filler.
Between every act, the viewer has to *see* the mode change: hold the hotkey,
press Tab, watch the pill's badge flip. That gesture is the single idea this
video exists to teach, so it gets real screen time on both occurrences, not
an implied jump cut.

It's fine to cut between acts in editing — each beat itself has to be a
real, unedited interaction (no sped-up typing, no faked text, no faked step
log).

### Two decisions, made explicitly rather than papered over

**1. No correction beat in Act 1, not even a trimmed one.** The brief allows
keeping one *if* it's genuinely cheap. I costed the cheapest possible version
— sentence, release, select the misheard word, hold-and-speak the correction,
release, word updates, no waiting for the "Remembered" note — and it still
runs roughly 7–10 seconds of content that can't be shortened further (a real
sentence, a real selection, a real second recording, a real model round-trip
for the correction). That alone is close to Act 1's entire budget, and it
would drag in the same setup burden Demo 2 already carries (deleting the
pre-existing `Vercel ← Versale` dictionary row so the mishearing can
reproduce). Act 1 stays pure: hold, speak, release, land. The correction
story is Demo 2's job, told at its own pace, not squeezed into the act that's
supposed to feel instant.

**2. The ending is Agent's completion — no dictation callback.** With the
correction loop out of the hero entirely, there's no "prove the fix stuck"
beat left to close on, and that's fine: Agent's finish (the notification, the
real result, the Finder cutaway in Act 3 below) is a stronger ending on its
own than a callback to Act 1 would have been. The video ends where its
weight already is.

### Setup specific to this demo

1. **Dictation method: Direct** (`Settings → Dictation output → On release →
   Direct`) — no Review panel needed; this hero doesn't do the correction
   loop (see decision 1 above).
2. **Pick the app you'll dictate into** for Act 1 — a blank Notes document or
   empty Mail compose window, plain text field, nothing else in frame.
   Position this window in a consistent, known spot (e.g. left-of-center) so
   the editor can find it without guessing.
3. **Position the main window** (for Act 3's step log) in a consistent spot
   before recording, e.g. centered or center-right — its position isn't fixed
   by the app, so pick one now rather than letting it land wherever it last
   was.
4. **Pick the Agent task in advance and rehearse it once, off camera**, so you
   know roughly how long it takes and what the step log actually shows before
   the real take (see Act 3's task and its note on verifying this live).
5. Turn on Do Not Disturb (see "What to avoid capturing").

### Act 1 — Transcribe: fast, small, first (~0:00–0:10)

**On screen:** cursor already placed in the blank Notes/Mail field. Hold the
hotkey — the listening pill appears bottom-center with live captions tracking
your voice. Release.

**Say:**
> "Remind the team the standup moved to 10 AM."

**What happens:** the sentence writes straight into the field the instant you
release — no panel, no wait. This act exists to be over almost as soon as it
starts: the "plain dictation, nothing fancy" baseline the other two modes get
compared against.

**Must be visible:** the listening pill with live captions during the hold;
the text landing in the field immediately on release.

**Cursor:** wherever it lands after you click into the field to place the
caret — then leave it alone. Nothing else in this act needs a click.

**Zoom shot list (one moment, editor adds it later):** the instant the text
lands in the field. Frame **just the text field**, not the pill (which is
gone by then) and not the wider window chrome. Hold ~1–2s — long enough to
read the sentence, short enough that "fast" still reads as fast.

### Switch: Transcribe → Ask (~0:10–0:14)

**On screen:** hold the hotkey down again, but don't speak yet. While
holding, the pill reappears and — because nothing is transcribed yet — shows
a **"Tab switches to Ask Agent"** row alongside the mode badge. Tap **Tab**
once. The mode badge on the pill flips from **Transcribe** to **Ask**
instantly, live, while you're still holding. Release without speaking (under
the ~0.3s long-press threshold) so nothing is recorded — a small toast reads
**"Mode changed"** with **"Ask"** underneath it, and disappears after about a
second.

**Must be visible:** the mode badge changing from Transcribe to Ask on the
pill itself, live — this is one of the two most important frames in the whole
video, because it's the only place a viewer sees "one key, one gesture, three
modes" actually demonstrated rather than claimed. Don't cut past it.

**Cursor:** parked well away from bottom-center before this beat starts (e.g.
top-left corner), so nothing stray sits in the frame a zoom will crop to.

**Zoom shot list:** the badge itself, mid-flip. Frame **tight on the pill
only** — this is a small UI element and the label change is the entire
content of the shot. Hold through the flip plus the "Mode changed / Ask"
toast, ~1.5–2s.

### Act 2 — Ask: the middle beat (~0:14–0:29)

**On screen:** hold the hotkey, speak, release.

**Say:**
> "What's the current USD to Japanese yen exchange rate?"

(Any genuinely time-sensitive question works — a live number makes it obvious
this isn't reciting memorized text. Avoid anything that could return personal
or sensitive results.)

**What happens:** the pill morphs into a result card. Briefly you'll see
**"Searching and answering…"** before the answer replaces it — that status
line is real screen text, not narration, and is worth letting play out rather
than cutting past. The answer renders as Markdown and is copied to the
clipboard; it is **not** inserted into any app, by design.

**Must be visible:** the pill-to-card morph; the "Searching and answering…"
status; the final answer card.

**Cursor:** stays parked from the switch beat — nothing to click in this act.

**Zoom shot list:** the swap from "Searching and answering…" to the final
answer text. Frame **the card, bottom-center, only**. Hold through the swap
and a beat into the answer — long enough to read its opening line.

### Switch: Ask → Agent (~0:29–0:33)

Same gesture and framing as the first switch: hold, tap Tab (badge flips
Ask → Agent), release without speaking. "Mode changed" / "Agent" toast.

**Must be visible:** the badge flipping to Agent. This is the second of the
two most-important frames — by now a viewer who caught the first switch
clearly will read this one at a glance, which is the point of showing it
twice rather than once.

**Cursor:** same as the first switch — parked away from bottom-center.

**Zoom shot list:** same framing as the first switch — tight on the pill,
through the flip and the toast, ~1.5–2s.

### Act 3 — Agent: the climax (~0:33–1:25+, edited down)

**On screen:** hold the hotkey, speak, release.

**Say:**
> "Look up the latest stable version of Next.js and save it to a text file on my desktop."

**What happens:** the heard task shows on screen for about 1.5 seconds with a
countdown and "Esc to cancel" — let it run out. The panel reads **"Dispatched
to Agent"** and returns to idle almost immediately — this is genuinely
non-blocking, so it's honest to show a beat of you doing nothing else rather
than staging busywork. In the background the Agent Runtime really does call
its web-search/fetch tools and then writes a file — open the Agent tab's
"View steps" disclosure (live, or captured in a second pass over the same
run) to show the actual tool calls and their output; this is the detail that
keeps the act from reading as fake. When it finishes: a system notification
reads **"Agent finished the task,"** the result is on the clipboard as a
draft, and — the strongest single shot in the video — **cut to Finder
showing the new file sitting on the Desktop.** A file that exists because you
asked for it, out loud, less than a minute ago, is a stronger payoff than any
number in a chat panel, and it's the shot this whole video has been building
weight toward.

Because the real run takes real time end to end, it's fine to **jump-cut**
from dispatch → step log → notification → the Finder cutaway — just don't
fabricate the step log or the file; let the real run produce both and cut the
dead air, not the content.

**Must be visible:** the 1.5s heard-transcript-plus-countdown; "Dispatched to
Agent"; at least one real tool call in the step log; the completion
notification; the actual file on the Desktop.

**Cursor:** parked and still through the hold-and-speak and the 1.5s
countdown (nothing to click yet). Once "Dispatched to Agent" shows, it's fine
— expected — to move with purpose: click into the Agent tab to open "View
steps," and later click over to Finder. Those are real, meaningful clicks,
not drift.

**Zoom shot list (this act has two, being both longest and most complex —
one "proves it's real," the other is the payoff and doesn't need a zoom at
all):**
- The primary zoom: a real command/tool call and its output in the step log.
  Frame **just the step log's content area** inside the Agent tab, not the
  whole main window. This is the moment that keeps the act from reading as a
  magic trick, so give it a real hold — ~2–3s, long enough to actually read
  the command.
- The Finder reveal is **a cut, not a zoom** — the point is a plain,
  undisguised, full view of a real file that exists. Don't tuck it into a
  tight crop; let it read as exactly what it is.

**Verify before the real take:** rehearse this task once off camera. Confirm
(a) it doesn't trigger the destructive-command approval card — it shouldn't,
since nothing here matches a named delete/overwrite/pipe-to-interpreter
pattern, but Agent's exact tool choice for "save it to a text file" isn't
something the code guarantees, only the approval gate's rules are — and (b)
it finishes in a reasonable window so the edited cut doesn't need to hide an
awkwardly long wait. If it doesn't behave predictably, fall back to a
simpler, guaranteed-single-tool-call task — **"Check how much free disk space
I have left and tell me in gigabytes"** — which is a `df`-style call with no
file-write step and a spoken/text result instead of a Finder cutaway. It's a
weaker payoff than a file appearing, but it's a sure thing; use it rather
than force the stronger version if rehearsal doesn't cooperate. (If you fall
back to this task, the step-log zoom above still applies; there's just no
Finder cut afterward — the notification and the result on screen become the
closing shot instead.)

---

## Demo 2 — Transcribe clip: the correction loop (silent, looping)

**One point, no narration:** it heard the word wrong, you fixed it by voice,
and it will not get it wrong again.

### A duration call I need to flag

The brief for this clip asked for "a handful of seconds," matching the other
two loops. **The full correction loop does not fit in that.** Walking through
it end to end — release, delivery, select the word, hold-and-speak the
correction, the model round-trip, the word updating, the "Remembered" note
appearing and being legible — is realistically **12–18 seconds** even with
zero dead air, mostly because of two things nothing can compress without
cutting content: the correction is a real API call to whatever LLM is
configured (not instant), and the "Remembered: X → Y" note needs to sit on
screen long enough for a silent viewer to actually read it, since it's the
entire payoff of the clip.

**What I'm proposing instead of cramming it in:** make this one clip longer
than the other two — target **~15 seconds** rather than ~5–8s — and only
compress the one genuinely dead beat (the correction's processing wait, which
has no visible motion happening) with a hard cut rather than a visible
speed-ramp, the same way Demo 4's Agent clip is already allowed to jump-cut
its own dead air. Everything the viewer actually needs to read — the
mishearing, the selection, the word updating, the "Remembered" note — stays
at real, watchable speed. If a uniform ~5–8s length across all three loops
turns out to matter more on the page than this one being fully honest, the
simpler fallback is dropping to a beat that shows the *mechanism* without the
full payoff: mishearing → select → hold-and-speak → word updates, cutting out
right as it updates, without waiting for or showing the "Remembered" note.
That's a real, complete, shorter loop — it just doesn't prove the "learns you"
claim on its own the way the full version does. My recommendation is the
~15s version; the shorter fallback is there if timing on the page forces it.

### Setup

- Mode: Transcribe. **Dictation method: Direct** (`Settings → Dictation
  output → On release → Direct`) — this clip specifically needs the
  post-delivery in-place correction, which only exists on the Direct/Tidy
  path (Review is a different flow with its own hint mechanism inside its own
  panel, and adds a whole extra floating window and an explicit ⌘Return
  commit step this clip doesn't have time for).
- **Reset the dictionary entry this clip teaches, so the mishearing can
  happen on camera.** As of this writing, `Settings → Memory → Entity
  dictionary` already has a real entry `Vercel ← Versale` (confidence 0.8,
  origin "Confirmed by you") from an earlier correction on this machine.
  Because the dictionary's alias rewrite applies to every transcription,
  leaving that row in place means saying "Vercel" will likely transcribe
  correctly immediately, with nothing to fix on camera. Delete that row
  (trash icon on the entry) before recording this clip.
- **Rehearse off camera first.** Say the target sentence (below) once or
  twice and confirm OpenType still mishears "Vercel." ASR isn't perfectly
  deterministic — if it transcribes correctly today, try again, or pick a
  different real proper noun you know this Whisper model mishears and adjust
  the spoken lines. Don't fake a mishearing that didn't happen.
- Frontmost app: the same kind of plain text field as the other clips — Notes
  or Mail compose, cursor placed, nothing else in frame.

### Beat (single loop, ~15s target — see the duration note above)

**On screen, in order:**
1. Cursor blinking in the empty field → hold the hotkey → listening pill with
   live captions → release.
2. Text lands immediately (Direct mode) — the misheard word is visibly wrong
   in the delivered text (e.g. "Versale" where you said "Vercel").
3. Double-click the misheard word to select it.
4. Hold the hotkey again — this now means "say a correction for the selected
   word," not "start a new dictation" — speak, release.
5. *(hard cut past the processing wait — no visible motion happens here, see
   the duration note)*
6. The word updates in place, in the real app, to the correct spelling.
   Underneath the delivery toast, a line reads **"Remembered: Versale →
   Vercel"** (substitute whatever the actual mishearing was) — hold on this
   for at least ~1.5–2s so a silent viewer can actually read it before the
   loop restarts.

**Say (in order):**
> "The staging deploy on Vercel finished."

then, after selecting the misheard word:

> "That's wrong, it should say Vercel."

**Why this exact second line:** the entity-dictionary write only fires when
the sidecar's correction gate judges the replacement to be a short, term-like
fix — not a longer rewritten phrase (`sidecar/src/transcribe/learnCorrection.ts`:
the replacement must be short, and must not simply contain the selected text
as a substring). A short, specific correction naming just the one word is
what reliably produces the "Remembered" note; a longer or vaguer instruction
risks the correction applying without teaching the dictionary anything, which
would silently break this clip's whole point.

**Must be visible:** the mishearing in the delivered text (this is the setup
— without seeing something wrong, "fixed" means nothing); the word visibly
changing in place, in the real app; the "Remembered: … → …" line, held long
enough to read.

**Cursor and zoom:** park the cursor away from the field before the hold
(nothing is clicked during the beat) and leave it still through the whole
sequence — this clip is entirely keyboard/voice like the rest. If a zoom gets
added in the editor, the one moment worth it is the word updating in place
after the correction (step 6) — frame just the text field, held long enough
to read the "Remembered" line underneath.

**On "已记住" / "Remembered" being screen-verified vs. code-verified:** the
mechanism itself — that a qualifying correction gets written to the entity
dictionary — is something the owner has already confirmed by hand works.
What I verified from the code, not by watching it happen, is *where and how
long the acknowledgement is visible on screen*: for this Direct-mode in-place
correction path specifically, the note is attached to the same delivery toast
that re-arms an 8-second correction window after the fix lands
(`CorrectionWindow.windowSeconds`, re-armed rather than restarted — see
`AppModel.swift`'s in-place-correction handler), so it has up to **8 seconds**
on screen before it would time out on its own — comfortably longer than the
~1.5–2s hold recommended above. It renders as a line under the "Written to
[App]" toast, not as a separate popup. I did not have an on-screen recording
to confirm the exact rendered position/animation, only the state-machine
timing and placement from the source — worth a quick rehearsal glance before
the real take to confirm it reads the way this script assumes.

---

## Demo 3 — Ask clip (silent, looping, ~5–8s)

**One point, no narration:** speak a question that needs current information,
and get a real answer in the overlay — not a canned response.

### Setup

- Mode: Ask (set via the menu bar popover beforehand — no need to show the
  mode switch in this clip; that's the hero's job).
- Desktop otherwise clean; the overlay appears bottom-center over whatever's
  behind it, so pick a plain, uncluttered background (empty desktop or a
  neutral app window).
- Use a **different question from the hero video's** so the two don't feel
  like reruns of each other to someone who watches both.

### Beat (single continuous loop)

**On screen:** hold the hotkey → listening pill with live captions → release
→ the pill morphs into the result card, passing through the visible
**"Searching and answering…"** status line → the answer renders.

**Say:**
> "What's the latest stable version of Next.js?"

(Or another concrete, verifiable, evergreen tech fact that changes over time
— the point is a viewer who reads the on-screen status and the specific
answer can tell this isn't a static, memorized response.)

**Must be visible:** the "Searching and answering…" line (this is the only
on-screen signal that a web lookup happened — there's no separate "used the
web" badge in the UI, so this status text is the whole visual argument and
has to be legible and held long enough to read, not blinked past); the final
answer card with a specific, current fact in it.

**Cursor and zoom:** cursor parked and still for the whole clip — nothing to
click. If zoomed, frame the card at the "Searching and answering…" → answer
swap, same as the hero's Act 2.

---

## Demo 4 — Agent clip (silent, looping, ~6–10s, time-compressed)

**One point, no narration:** a real task with real shell access, and a
result you can see land — not a magic trick, not a fake spinner.

### Setup

- Mode: Agent (set via the popover beforehand).
- Pick a task that (a) genuinely calls a tool, (b) does **not** trigger the
  destructive-command approval card (nothing that deletes, overwrites, or
  pipes into an interpreter — an approval card mid-loop would need narration
  to explain, which this clip doesn't have), and (c) finishes quickly. "How
  many files are in my Downloads folder?" or the disk-space check both work
  and are simpler/faster than the hero's file-writing task — this clip
  doesn't need the Finder cutaway, just a real tool call on screen.

### Beat (recorded in real time, edited down to a tight loop)

**On screen, in order:** hold the hotkey → live captions → release → the
heard task shown on screen with the countdown bar and "Esc to cancel" for
1.5s → **"Dispatched to Agent"** → (time-compress here) → the Agent tab's
step log with a real tool call and its output genuinely visible on screen →
the completion notification.

**Say:**
> "How many files are in my Downloads folder?"

**Must be visible:** the 1.5-second heard-transcript-and-countdown (this is
what proves it isn't instant/fake — there's a real pause where the task could
still be pulled back); a real command and its real output in the step log
(the thing that makes this not look like a magic trick); the completion
notification or the result appearing.

**Why the step log matters here specifically:** the landing page says plainly
that Agent has real shell access, no sandbox, and returns drafts, not
finished actions. A clip that only shows "task in → checkmark out" would
contradict that copy by looking like magic. Showing the actual command in the
step log is what keeps this clip honest.

**On the time compression:** the real run may take anywhere from a few
seconds to closer to a minute depending on the task. Record the whole thing,
then cut it down — speed-ramp or jump-cut the waiting, not the content. Don't
mock up a step log; use the one the real run produced.

**Cursor and zoom:** still during the hold-and-speak and the 1.5s countdown;
fine to move with purpose once you click into "View steps." Zoom (if added)
frames just the step log's content area — same shot as the hero's Act 3
primary zoom, just without the Finder cut afterward.

---

## Recording mechanics

These cover **capture and export**, not in-app recording settings — see
"Screen Studio settings" above for auto-zoom, key display, and the shot lists;
this section is what happens once a take is in the can.

**Capture area:** record the **whole screen** in Screen Studio, not a cropped
region — don't set up a capture area that's just the app window. Two things
live at the edges that all four demos need: the listening pill sits
bottom-center of the screen (not anchored to any one app window), and the
menu bar icon at the top is how you switch modes without narration in the
silent clips. A capture area tight around "just the app" cuts one or both
off before you ever get to the editor. Every crop and zoom — the tight frames
in the per-act shot lists above — gets added afterward **inside Screen
Studio's own editor**, working from the full-screen source; there's no
separate crop-in-a-different-tool step.

**Resolution and aspect ratio:**
- Hero video (Demo 1): 16:9, target **1920×1080** on export. Record at your
  display's native resolution (or higher, if you record on a larger external
  display) and let Screen Studio's export step downscale — going up from a
  smaller capture looks worse than going down from a larger one.
- Looping clips (Demos 2–4): no fixed container size has landed on the page
  yet (that's a parallel, in-progress task), so export these at the **same
  1920×1080 16:9** as the hero video. That gives whoever builds the page room
  to crop to whatever the final tile shape turns out to be, rather than
  needing a re-shoot.

**File size:** this is a static site with no CDN beyond what Vercel's own
edge network provides, so keep files lean:
- Hero video: aim under **8–10 MB** for a ~90-second 1080p clip. Screen
  Studio's own export dialog has quality/bitrate controls — start with its
  default MP4 export and check the resulting file size before shipping it; if
  it comes in over budget, drop the export quality setting a notch rather
  than shipping an oversized file, since there's no separate compression pass
  planned after Screen Studio's export in this workflow.
- Looping clips: each should be a few hundred KB to low single-digit MB —
  they're a handful of seconds (or, for Demo 2, ~15s — still short), muted,
  so there's no audio track to carry and a lower quality export setting is
  fine here too, since fine text detail (the overlay's small type) matters
  more than color fidelity.

**Formats:**
- Export the hero video as **MP4 (H.264)** directly from Screen Studio, plus
  a **poster frame** — a single still image shown before the visitor clicks
  play, since it's click-to-play rather than autoplay. Screen Studio can
  export a still from any frame in the timeline; pick one that reads as
  "voice input tool" at a glance even paused — a mode-switch beat (badge
  mid-flip) or the Agent step log in Act 3 both read better paused than a
  static empty text field.
- Export the looping clips as **MP4 (H.264)** as well, muted — Screen Studio
  can export without audio, or just make sure nothing needs the track since
  these are silent by design. The `loop`/`autoplay`/`muted` HTML treatment is
  left to whoever wires up the page; the job here is a clean, seamlessly-
  looping source file. Trim the in/out points in the editor so the loop
  doesn't visibly jump — hold the final frame briefly (~1s) before the cut
  back to the start in all three.

**What to avoid capturing:**
- **API keys.** Never have `Settings → AI model` or `Settings → Speech
  recognition` open with a key field visible mid-recording — saved keys
  render masked (e.g. `sk-b...81ff`) in the UI already, but don't rely on
  that; just don't have those settings screens open during a take that will
  ship.
- **Real file names and paths.** The Agent step log and any file-listing or
  file-writing tool output will show whatever's actually in your
  Downloads/Desktop — check the task you pick doesn't surface a personal or
  embarrassing file name before you commit to that take. This matters more
  than usual for the hero's Act 3, since it deliberately shows a real
  Desktop in Finder.
- **Real names in the menu bar or window titles.** macOS shows the logged-in
  user's name in a few system-level spots (e.g. Control Center, sharing
  sheets) — steer clear of opening those during a take, and check window
  titles of whatever app you're dictating into for anything identifying.
- **Notification content from other apps.** If Slack/Mail/Messages
  notifications are enabled, a stray banner mid-recording can leak someone
  else's message. Turn on Do Not Disturb for every take.

---

## What I couldn't verify or script

- **`USER_GUIDE.md`'s "5 tabs" (输入/历史/问答/Agent/设置) is stale.** The
  current main window (`AppModel.AppTab`) has four: **Sessions, Dictation,
  Memory, Settings** — Ask and Agent history merged into one Sessions list
  after the 2026-08-14 redesign. No demo routes through the main window's
  tabs, so this didn't change a beat, but it would have been wrong to script
  "open the Q&A tab."
- **The mode-switch gesture (the two Switch beats in the hero) is verified
  precisely from the overlay's SwiftUI source, not from watching a recording
  of it.**
  `OverlayController.swift`'s listening layout shows a `ModeTag` badge next to
  the waveform plus, while the hotkey is held and nothing's been spoken yet, a
  "Tab switches to [other modes]" row; tapping Tab flips the badge live; a
  quick press-Tab-release (under the ~0.3s hold threshold) shows a "Mode
  changed" toast with the new mode's name underneath, staying up ~1.2s
  (`OverlayHideBehavior.hideBehavior`). I'm confident in this timing and
  layout because it's directly in the state machine, but I did not have a
  screen recording to sanity-check the actual animation reads as clearly on
  screen as the code implies — worth a rehearsal look before the real take.
- **The "Remembered: X → Y" acknowledgement's on-screen visibility (Demo 2)
  was verified from code, not from watching it happen.** The owner has
  confirmed by hand that voice correction and the dictionary write genuinely
  work; what I traced through `AppModel.swift` and `OverlayController.swift`
  is specifically *where it renders and for how long* — for the Direct-mode
  path this clip uses, it's a line under the delivery toast, alive for up to
  8 seconds (the re-armed correction window), not a separate popup. See the
  callout in Demo 2 for the full trace and why I'm flagging this rather than
  asserting it as watched-and-confirmed.
- **Whether "Vercel" will mishear on demand is not guaranteed.** It happened
  for real on this machine once (there's a live `Versale → Vercel` row in the
  entity dictionary, confidence 0.8, origin "owner"), which is why Demo 2 is
  built around it, but ASR mishearing isn't reproducible on command. Both
  demos that depend on it (this revision removed the correction loop from
  the hero, so now only Demo 2 needs it) have an explicit rehearsal step and
  a fallback instruction.
- **The hero's Agent task (Act 3) — "look up the latest Next.js version and
  save it to a file" — is scripted as the strongest available payoff (a real
  file appearing on the Desktop), but I could not verify from the code which
  specific tool the Agent Runtime will choose for "save it to a text file,"
  only that the approval-card gate won't stop it (it isn't a named
  destructive operation).** I flagged this in Act 3 with an explicit
  rehearse-first instruction and a simpler, guaranteed fallback task
  (disk-space check, no file write) if the stronger version doesn't behave
  predictably or takes too long to edit cleanly.
- **Where the correction loop lives, stated plainly:** it is not in the hero
  at all, not even trimmed — see Demo 1's "Two decisions" section for the
  cost breakdown that ruled out even a cheap version. It lives entirely in
  Demo 2, run at its own ~15s pace rather than compressed to match the other
  two loops. Nowhere else in this round.
- **The hero's closing beat, stated plainly:** Agent's completion (the
  notification, the result, the Finder cutaway) is the video's ending. There
  is no separate "proof it stuck" callback — with the correction loop out of
  the hero, there was nothing left for a callback to refer back to, and
  Agent's finish is a stronger close on its own than that callback would have
  been.
- **The Screen Studio specifics (the auto-zoom setting's exact name, that a
  record-time manual-zoom shortcut doesn't exist and is only an open feature
  request, and that key-display is a real toggle) are taken as given from
  the brief, not independently verified against the app** — Screen Studio is
  outside this repo, so I had no source to check it against the way I could
  check everything else in this doc. If any of those three specifics turn out
  to not match the installed version, the shot lists and cursor guidance
  above still hold; only the exact settings-menu path would need correcting.
- **No dedicated "used the web" indicator exists in the Ask UI.** The landing
  page copy says Ask will "cite what it used," and the answer is rendered as
  Markdown, so an inline link is possible if the model includes one, but
  there's no separate citations panel or badge to point the camera at. Demo 3
  (and the hero's Ask beat) lean on the "Searching and answering…" status
  text instead, since that's the one on-screen, narration-free signal that's
  actually guaranteed to appear.
- **The Transcribe clip's duration is a judgment call, not a clean pass.**
  See the callout at the top of Demo 2 — the full correction-and-remember
  loop realistically needs ~15 seconds, not the "handful of seconds" the
  other two loops target, because of a real API round-trip and a note that
  needs to be legible, not because of padding. I proposed letting this one
  clip run longer rather than cutting content to force a uniform length, with
  a specific shorter fallback if page layout ends up needing all three loops
  the same length.
- **Nothing else was dropped for not existing.** Every other beat scripted
  above maps to a real, currently-shipping code path.
