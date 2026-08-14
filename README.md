# opentype-site

The landing page for **OpenType**, a local-first macOS voice input tool.

Deployed on Vercel. The product itself lives in a separate (private) repository;
nothing here depends on it.

## What this is

One static page, no build step and no dependencies:

```
index.html    the page; ships the Chinese copy inline
styles.css    all styling
i18n.js       both languages' copy + the 中文 / EN toggle
favicon.svg
vercel.json   security headers and cache policy
```

Open `index.html` in a browser to work on it. There is nothing to install and
nothing to compile.

## Editing copy

Every string lives once, in `i18n.js`'s `COPY` object, keyed by a `data-i18n`
attribute in the markup. To change a line, edit both languages' entry for that
key.

The Chinese copy is *also* inline in `index.html`. That is deliberate: it is
the fallback if the script fails to load, so the page still reads correctly
with no JavaScript. If you change a Chinese string in `i18n.js`, change the
matching inline text too — they are the only two places that can drift.

Language selection prefers a stored choice, then the browser's language, and
falls back to English.

## Deploying

```sh
vercel        # preview
vercel --prod # production
```

Pushes to `main` deploy automatically once the GitHub repository is linked to
the Vercel project.

## A note on claims

The page describes what the app actually does today, including its limits —
that the agent can run real commands, that Ask and Agent send text to a model
provider the user configures, and that there is no public release yet. Keep it
that way when editing: an overclaim here is a promise someone else has to keep.

## Short install URLs

`/install` and `/agent` are rewrites (see `vercel.json`) pointing at
`scripts/install-release.sh` and `docs/onboarding/coding-agent-setup-prompt.md`
in the [OpenType repo](https://github.com/iyidgnaw/OpenType). They exist so the
two install one-liners on this page stay short enough to read aloud, while the
app repo remains the single source of truth for both. Note that `vercel.json`
is strict JSON — an unrecognised top-level key (a `"comment"`, say) fails the
deployment rather than being ignored.
