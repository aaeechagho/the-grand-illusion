# The Grand Illusion | भविष्य प्रलंबित

**Live website:** https://aaeechagho.github.io/the-grand-illusion/

*A bilingual, multidisciplinary satire publication examining the grand gap between what is announced and what is actually delivered.*

> घोषणेला गती. अंमलबजावणीला वेळ.

The Grand Illusion is an independent Marathi-English publication about institutions, public life, administration, education, politics, public communication and the many performances that accompany promises of progress.

It looks at the distance between announcements and outcomes, ambition and execution, ceremonial beginnings and meaningful results.

The publication uses satire, observation and critical commentary to ask questions that often disappear beneath presentations, press releases, ceremonies and official language.

Marathi and English pieces may explore the same subject, but they are written as independent essays with their own rhythm, humour and cultural register—not as line-by-line translations.

## The publication's identity

**Publication:** The Grand Illusion | भविष्य प्रलंबित  
**Tagline:** घोषणेला गती. अंमलबजावणीला वेळ.  
**Marathi byline:** **आ.** ई. चा. घो

**Author's guiding line:**

> पद तुमचं असेल; पण प्रश्न विचारण्याचा अधिकार माझाही आहे!

The byline आ. ई. चा. घो is a pseudonymous literary signature. The narrator is an ordinary citizen with an unusually active question-asking habit and the confidence to ask questions usually reserved for those in positions of authority.

The narrator is not presented as an actual elected representative or public official.

Every Marathi article will carry the signature:

— **आ.** ई. चा. घो

## What this publication explores

- Institutional announcements and the realities that follow them.
- Education, research, innovation and the language of achievement.
- Public administration, committees, procedures and accountability.
- Political communication, public promises and institutional image-building.
- Ceremonies, memorandums, press releases and the vocabulary of progress.
- The everyday gap between what is promised, what is measured and what is delivered.

The intention is not to dismiss every initiative or institution. It is to examine claims, ask questions and distinguish visible activity from demonstrable outcomes.

## Languages and reading rooms

The publication has two reading spaces:

- **Marathi:** `/mr/`
- **English:** `/en/`

Both languages are independent editorial spaces. An article in one language may inspire a related article in the other, but neither is required to reproduce the other's structure or wording.

## Website and technology

The live publication is hosted on GitHub Pages using Jekyll.

The repository includes:

- A responsive Marathi-English static website.
- Separate Marathi and English reading rooms.
- An article archive.
- Editorial policy and corrections pages.
- A privacy note and cartoons gallery.
- Original SVG illustrations featuring fictional institutional archetypes.
- GitHub Actions deployment to GitHub Pages.

## Add a post

Create a Markdown file in `_posts/` using this pattern:

`YYYY-MM-DD-short-title.md`

Use the following front matter for a Marathi article:

```yaml
---
layout: post
title: "मराठी शीर्षक"
lang: mr
lang_label: "मराठी"
permalink: /mr/your-short-title/
excerpt: "लेखाचा थोडक्यात परिचय."
fictional_composite: true
---

लेख इथे लिहा.

— आ. ई. चा. घो.
