# The Grand Illusion | भव्य आभास

**A multilingual, multidisciplinary satire publication examining the theatre of power, institutions, administration, politics, public promises and organised influence.**

Marathi and English pieces may share a subject, but they are independent literary works. Each language has its own voice, rhythm, humour, cultural references and level of satire. They are not line-by-line translations.

> पद तुमचं असेल; पण प्रश्न विचारण्याचा अधिकार माझाही आहे!

*The announcement is magnificent. The ceremony is historic. The outcome is awaited.*

---

## What is this publication?

**The Grand Illusion** is an independent satire publication exploring the gap between institutional presentation and observable reality.

It examines the language, rituals and machinery of organised public life: how announcements become achievements, how committees multiply, how metrics acquire grand meanings, how partnerships become ceremonies, and how accountability is sometimes discussed more extensively than it is demonstrated.

Its scope is deliberately multidisciplinary.

Subjects may include:

- Educational institutions, universities and research organisations.
- Public administration, bureaucracy and institutional governance.
- Politics, public representatives, ministries and government departments.
- Corporate influence, funding announcements and public-private partnerships.
- Public relations, institutional branding and reputation management.
- Academic prestige, intellectual posturing and the performance of expertise.
- Committees, procurement, grants, MoUs, projects and accountability.
- Technology, innovation, entrepreneurship and development narratives.
- Media language, public communication and the politics of recognition.
- Everyday encounters with systems, procedures and institutional culture.

The publication uses storytelling, fictional composite incidents, irony, wordplay, cartoons, comic timing and observational humour.

Its central question is simple:

**When the presentation is complete, where is the actual outcome?**

---

## What is included

- A responsive Marathi/English static website built with Jekyll.
- Separate `/mr/` and `/en/` reading rooms.
- An archive, editorial policy, corrections page, privacy note and cartoons gallery.
- Original SVG comic illustrations featuring fictional institutional archetypes.
- Editable Marathi and English starter essays.
- A GitHub Actions workflow for deployment to GitHub Pages.
- **MIT License for software and code.**
- **Creative Commons Attribution 4.0 (CC BY 4.0) for original essays and artwork.**

---

## Publication identity

**Publication name:** The Grand Illusion | भव्य आभास

**Central theme:** The theatre of institutions, power, prestige, progress and public promises.

**Publication style:** Multilingual satire, storytelling, social observation, institutional comedy and visual humour.

**Author's public identity:**

> पद तुमचं असेल; पण प्रश्न विचारण्याचा अधिकार माझाही आहे!

**Marathi author signature:**

> — **आ.** ई. चा. घो.

Every Marathi article should end with the signature:

— **आ.** ई. चा. घो.

The recurring narrator is an ordinary citizen with an unusually active question-asking habit. The character approaches public events, institutional ceremonies and administrative encounters with curiosity, confidence and a healthy appetite for uncomfortable questions.

The narrator is not represented as an actual elected representative, government official or institutional insider.

The signature and public-facing author identity are literary conventions. They do not imply that the narrator holds public office.

---

## The literary approach

The publication draws on the tradition of Marathi observational humour, social comedy, irony and conversational storytelling.

It values:

- Humour that emerges from recognisable situations.
- Sarcasm built through dialogue, pauses and unexpected observations.
- Characters who represent fictional institutional archetypes.
- Wordplay involving administrative, political, academic and corporate vocabulary.
- A gradual reveal rather than an aggressive opening accusation.
- Comic timing, understated conclusions and memorable closing lines.

Marathi and English should each have their own literary personality.

A Marathi essay should feel naturally Marathi. An English essay should work as an independent English-language piece. Shared subjects do not require identical structure or jokes.

The publication may use terms such as *governance, accountability, transparency, innovation ecosystem, strategic partnership, national impact, institutional excellence, stakeholder engagement,* and *research translation* as material for satire.

These terms are not automatically dishonest. The satire examines how language is used, what it communicates and whether the promised outcomes can be observed.

---

## Editorial commitments

1. Satirise systems, incentives, public language, procedures, institutional rituals and observable conduct—not private lives or unverified rumours.
2. Clearly label invented scenes and composite characters as fiction or composite satire.
3. Do not present invented dialogue, private conversations or fictional incidents as evidence of real wrongdoing.
4. Do not imply that an identifiable person committed fraud, corruption or a crime without strong, attributable and reliable evidence and appropriate review.
5. Do not use fictional characters as thinly disguised portraits of real individuals.
6. When discussing a real public claim, link the original source, quote accurately, provide its date and distinguish announcements, allegations, findings and verified outcomes.
7. State what the available evidence establishes and what it does not establish.
8. Do not infer private motives from public conduct or institutional language.
9. Publish material corrections openly and date them.
10. Invite a right of reply before publishing substantial criticism of an identifiable institution or organisation.

The publication is not a platform for fabricated whistleblowing. Satire, opinion, documentary analysis and substantiated public-interest disclosures must remain distinguishable.

Read [EDITORIAL-POLICY.md](EDITORIAL-POLICY.md) before publishing.

---

## Publishing on GitHub Pages

1. Create a new GitHub repository. A public repository is required for GitHub Free Pages in the usual setup.
2. Download and extract the repository ZIP on your computer. GitHub does not automatically unpack a ZIP as a website source.
3. Upload the extracted repository contents, including the hidden `.github` directory, to the repository root, or use Git from a local working copy.
4. Open **Settings → Pages** and set the publishing source to **GitHub Actions**.
5. Check the `url` setting in `_config.yml`. Replace the example address with your actual site origin.
6. For a normal project site, leave `baseurl` empty in the configuration if the deployment workflow supplies the repository path during the build.
7. Push the files to the `main` branch.
8. Check the **Actions** tab for the build and deployment result and the **Pages** settings for the published address.

The workflow follows GitHub's documented Pages deployment process:

[GitHub Pages: Using custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

---

## Adding a post

Create a Markdown file in `_posts/` using this pattern:

`YYYY-MM-DD-short-title.md`

### Marathi post template

```yaml
---
layout: post
title: "मराठी लेखाचे शीर्षक"
lang: mr
lang_label: "मराठी"
permalink: /mr/your-short-title/
excerpt: "लेखाचा छोटा परिचय."
fictional_composite: true
---
```

Write the article in natural Marathi.

End every Marathi article with:

`— **आ.** ई. चा. घो.`

### English post template

```yaml
---
layout: post
title: "English Article Title"
lang: en
lang_label: "English"
permalink: /en/your-short-title/
excerpt: "A short introduction to the article."
fictional_composite: true
---
```

Write the English article as an independent literary work. Do not assume that it must reproduce the Marathi article's sentences, structure or jokes.

Set `fictional_composite: true` only when the article actually uses fictional or composite scenes.

For documentary or factual commentary, cite the relevant primary sources and identify the nature of the material accurately.

---

## Cartoons and comics

The cartoons are original fictional illustrations designed to represent recurring institutional archetypes.

Possible recurring characters include:

- **The Grand Announcer:** Every ordinary development becomes a historic milestone.
- **The Metrics Magician:** A projected number somehow acquires the appearance of a completed outcome.
- **The Committee Architect:** Every unresolved question receives a new committee.
- **The Visionary Consultant:** Has a framework for every problem, including the problem of implementing the framework.
- **The Photograph Coordinator:** Ensures that the historic moment is perfectly captured.
- **The Intellectual Ornament:** Uses impressive vocabulary while avoiding the simple question.
- **The Permanent Pilot:** A temporary project that has discovered the secret of eternal life.

These are fictional comic archetypes, not portraits or likenesses of real individuals.

New cartoons, comic strips and illustrated dialogues may be added as the publication develops.

---

## Pseudonymity and privacy

This repository is designed to support pseudonymous publication, but it cannot guarantee anonymity.

A public GitHub repository may expose:

- GitHub account and profile information.
- Commit authorship and contributor metadata.
- Publicly linked repositories and websites.
- Other identifying information voluntarily included in files or publication history.

A custom domain, hosting provider, payment trail, public cross-links or previously published material may also reveal connections.

The website intentionally avoids unnecessary analytics, public comment systems, newsletter forms and third-party font scripts. These choices do not guarantee anonymity.

Use a pseudonym only where it is safe and appropriate. Do not publish private correspondence, confidential documents, personal details or identifying details about other people without a legitimate basis.

Review the repository history and public site carefully before publication.

---

## Licences

This project separates software licensing from publication content.

### Software

Website code, layouts, styles and scripts:

[MIT License](LICENSE)

### Original publication content

Original essays, text, cartoons and SVG artwork:

[Creative Commons Attribution 4.0 International (CC BY 4.0)](CONTENT-LICENSE.md)

Third-party material is not relicensed by this repository. Its original copyright and licence terms continue to apply.

---

## Before the first public release

- Replace the example website URL in `_config.yml` with the actual site origin.
- Check all draft articles, source links, images, descriptions and bylines.
- Confirm that every Marathi article ends with `— **आ.** ई. चा. घो.`
- Remove private drafts and unintended metadata.
- Confirm that fictional scenes are clearly identified.
- Review the editorial policy and publication licences.
- Check GitHub's current privacy and Pages settings.
- Confirm that the website works on mobile and desktop.
- Publish corrections only when an actual correction is required. Do not invent a correction history.

---

## The guiding principle

> पद तुमचं असेल; पण प्रश्न विचारण्याचा अधिकार माझाही आहे!

A title does not exempt anyone from a question.

A ceremony does not substitute for an outcome.

A press release does not become evidence merely because it is beautifully written.

And a question does not become disrespectful merely because it is inconvenient.

**Welcome to The Grand Illusion.**
