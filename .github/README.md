# clinmaker.com

The ClinMaker marketing site: static HTML, CSS and JavaScript, published by GitHub Pages from `main`.

## Blog and News

Blog posts (`_blog/`) and news items (`_news/`) are Markdown files edited in [Pages CMS](https://app.pagescms.org) (configured in `.pages.yml`). GitHub Pages builds them with Jekyll into `_layouts/article.html`, and lists them on `blog.html` and `news.html`; `sitemap.xml` updates itself. The designed pages have no front matter, so Jekyll copies them unchanged.

This repository is public: write and approve drafts elsewhere, and only add them here when they are ready to publish.

## Branches

- **`main`** is the live site at clinmaker.com. Whatever is on `main` is published.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8790
```

Then open http://localhost:8790/. Open http://localhost:8790/heroes.html to compare the home-page hero options:
E is the current `index.html`; F, B, D and A are `index-f.html`, `index-b.html`, `index-d.html` and `index-a.html`. `index-b2.html` is B with the amendment scroll story (`assets/story.css`, `assets/story.js`) after "What ClinMaker gives sponsors and CROs". `index-b3.html` ("B3 · the whole picture", `assets/hero-b3.css`) leads with what ClinMaker is ("The unified clinical platform, built on CDISC standards."), shows the platform concept in the hero: the structured protocol at the centre, what comes straight from it on the left, and a numbered pipeline on the right from the casebook to the submission package, each step tagged with its standard (`assets/hero-b3.js` draws the lines), follows the hero with the whole platform in four parts (design, build, amend, then run and submit, which is in development), and orders the page as: where it starts, where ClinMaker is today (the two modules ready to demo, then the three parts in development), use cases, and one closing "Start with a demo, then a pilot." section. The amendment scroll story lives on the Protocol Digitization page (`assets/story.*`).

After changing `assets/v7.css` or `assets/v7.js`, bump the `?v=` tag on every page so browsers load the new file.

## Placeholder check

`.githooks/check-placeholders.sh` lists placeholder text still in the pages (`[to add …]`, `[to confirm …]`,
unfilled tokens such as `__FORMSPREE_ENDPOINT__`, including hidden `data-todo` blocks), and the draft hero pages.
It runs before every push to `main` and on pull requests into `main`. Turn the hook on once per clone:

```sh
git config core.hooksPath .githooks
```

## Before v7 goes live

1. Connect the request form to a form service delivering to contact@clinmaker.com, and send one test request.
2. Fill the Trust page facts (hosting, subprocessors, AI provider terms, encryption) and the counsel's wording for Privacy and Terms.
3. Move hero B (the team's pick, `index-b.html`, with the use cases straight after the hero) into `index.html`, and delete `heroes.html`, the `index-*.html` drafts and `assets/hero-*` except the B files it needs. If the team keeps the amendment story, start from `index-b2.html` instead and keep `assets/story.*`; for B3, start from `index-b3.html` and keep `assets/story.*` and the rules in `assets/hero-b3.css`.
4. Get the placeholder check passing, add redirects from the old page addresses, and review on desktop and phone.

## Design decisions so far

- Light theme only. Inter for headings, Host Grotesk for body text, IBM Plex Mono for data.
- Real product screens from the demo study, with study identifiers kept out of frame. No stock imagery.
- Keep text light, especially on the home page. Every product claim is checked against the platform code.
- Status labels are "Ready to demo" and "In development". No "AI-powered", "validated" or speed claims.
- "Request a demo" is the main call to action, with the pilot second. The order everywhere is demo, then pilot. The Protocol Teardown offer was dropped on 17 Nov 2026.
- Card rails show three cards with the next one peeking in, a dark dot pill with play/pause, and auto-advance that pauses on hover, focus or off screen.
- One motion system: tokens in `:root` of `assets/v7.css`, scroll reveals in `assets/v7.js`, and nothing moves under reduced motion.
- Founders: Sunish Raj (Founder & CEO), Matthew Marshall (Co-Founder & COO), Kamal Chadha (Co-Founder & CTO).
- Contact address: contact@clinmaker.com.
- No pricing on the website. `pricing.html` only redirects old links to the request form with a quote selected.
- Headings use one scale for the whole site, set as `--h1-home`, `--h1-page` and `--h2` in `assets/v7.css`: about 60, 49 and 40px at 1440 wide. Section headings stay within two lines.
- The Product menu follows the home page's story: Platform overview, Standards, Protocol Digitization, Study Build, then the Roadmap (what comes next).
- Every page has a one-line inline style just before `assets/v7.css` that hides the body until the stylesheet applies (`cm-reveal`, shown after 3 s regardless). It stops an unstyled first paint, where the logo SVG would fill the whole page. Copy it into any new page.
- Fonts are served from `assets/fonts` (no Google Fonts request). Before launch, add the SIL Open Font License 1.1 text as `assets/fonts/OFL.txt` (see `assets/fonts/NOTICE.md`).
