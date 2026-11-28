# भविष्य प्रलंबित | The Future Is Under Process

**A bilingual, multidisciplinary satire publication.** Marathi and English pieces may share a subject, but they are written as independent essays with their own rhythm, humour and cultural register—not as line-by-line translations.

> उद्घाटन आज. परिणाम पुढील सूचनेपर्यंत प्रलंबित.

## What is included

- A responsive Marathi/English static website built with Jekyll.
- Separate `/mr/` and `/en/` reading rooms.
- An archive, editorial policy, corrections page, privacy note and cartoons gallery.
- Three original SVG comic illustrations featuring fictional institutional archetypes.
- Two editable Marathi starter posts based on the stories drafted in the conversation, plus one independent English sample.
- GitHub Actions deployment to GitHub Pages.
- **MIT License for code** and **Creative Commons Attribution 4.0 (CC BY 4.0) for original writing and artwork**.

## The publication's identity

**Name:** भविष्य प्रलंबित | The Future Is Under Process  
**Tagline:** घोषणेला गती. अंमलबजावणीला वेळ.  
**Byline:** आ. ई. चा. घो. (a pseudonymous literary signature)

The narrator is an ordinary citizen with an unusually active question-asking habit. The character is not presented as a real elected representative or public official.

## Publish on GitHub Pages

1. Create a new GitHub repository. A public repository is required for GitHub Free Pages in the usual setup.
2. Download and **extract** this ZIP on your computer. GitHub does not unpack a ZIP as a website source automatically.
3. Upload the extracted repository contents (including the hidden `.github` directory) to the repository's root, or use Git from a local working copy.
4. Open **Settings → Pages** and set the publishing source to **GitHub Actions**.
5. Check `url` in `_config.yml`. For a normal project site, leave `baseurl` empty; the workflow supplies the repository path during the build. For a custom domain, update `url` after configuring that domain in GitHub Pages.
6. Push to the `main` branch. The workflow builds the site and deploys it. Check the **Actions** tab for the build result and the **Pages** settings for the published address.

The workflow follows GitHub's documented Pages sequence: checkout, configure Pages, build, upload the Pages artifact, and deploy it. See [GitHub's custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Add a post

Create a Markdown file in `_posts/` using this pattern:

`YYYY-MM-DD-short-title.md`

Use the front matter below:

```yaml
---
layout: post
title: "मराठी शीर्षक"
lang: mr
lang_label: "मराठी"
permalink: /mr/your-short-title/
excerpt: "दोन ओळींचा परिचय."
fictional_composite: true
---

लेख इथे लिहा.

— आ. ई. चा. घो.
```

For English, set `lang: en`, `lang_label: English`, and an `/en/.../` permalink. Do not assume the Marathi piece needs a literal English translation.

## Editorial commitments

1. Satirise **systems, public language, incentives, procedures and observable conduct**—not private lives or unverified rumours.
2. Keep fictional scenes clearly labelled as fiction or composite satire. Do not present invented dialogue, characters or incidents as evidence of real wrongdoing.
3. Do not imply that an identifiable person committed fraud, corruption or a crime without strong, attributable, reliable evidence and appropriate review.
4. When discussing a real public claim, link the original source, quote accurately, date it, distinguish claims from findings, and state what the source does not establish.
5. Do not use a fictional character as a thinly disguised portrait of a real person. Cartoons in this repository are invented archetypes, not likenesses.
6. Correct material errors publicly and date the correction.
7. Invite a right of reply before publishing substantial criticism of an identifiable institution or organisation.

Read [`EDITORIAL-POLICY.md`](EDITORIAL-POLICY.md) before publishing.

## Pseudonymity and privacy

This template does not make a publisher anonymous. A public GitHub repository can expose the account name, profile, commit authorship and other metadata. A custom domain, hosting provider, payment trail or public cross-links may also reveal connections. This site intentionally has no analytics, comment system, newsletter form or third-party font scripts, but those choices do not guarantee anonymity.

Use a pseudonym only if it is safe and appropriate for you. Do not publish personal details, private correspondence, confidential documents or identifying details about other people. Before making a real-world publication public, consider asking a trusted adult or qualified adviser to review privacy and reputational risks.

## Licences

- Software, layouts, styles and scripts: [MIT License](LICENSE).
- Original essays, copy and original SVG artwork: [CC BY 4.0](CONTENT-LICENSE.md), unless an individual file says otherwise.
- Third-party material is not relicensed by this repository; follow its own licence and attribution requirements.

## Before the first public release

- Replace `https://example.github.io` in `_config.yml` with the actual site origin.
- Check every draft, source link, image description and byline.
- Remove any private drafts or metadata that should not be public.
- Review GitHub's current privacy and Pages settings; a public Pages site is accessible on the internet.
- Make a first dated entry on `/corrections/` only when a correction is actually needed—do not invent a correction history.


## GitHub Pages deployment for this repository

This repository is configured for the project site `https://aaeechagho.github.io/the-grand-illusion/`.
In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. Do not use “Deploy from a branch” with this configuration. The included workflow builds Jekyll and supplies GitHub Pages' base path.

If you change the repository name, update `baseurl` in `_config.yml` to `/<repository-name>` and update `url` to your GitHub Pages host. If you use a user/organization site repository named `<username>.github.io`, set `baseurl: ""`.

After pushing changes, check **Actions → Build and deploy site**. Wait until both build and deploy jobs succeed, then hard-refresh the site (Ctrl+Shift+R / Cmd+Shift+R).
