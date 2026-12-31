# Vibeit

Static landing page for the Vibeit app.

## Site

Primary public path after GitHub Pages and the custom domain finish provisioning:

```text
https://www.mecury.co.uk/vibeit-studio/
```

GitHub Pages fallback:

```text
https://zhiluo20.github.io/vibeit-studio/
```

## Eclipse release and archive
- Production: [Eclipse](https://www.mecury.co.uk/vibeit-studio/).
- [Public archive](https://www.mecury.co.uk/vibeit-studio/archive/), including the previously published classic landing page.
- The pre-release production index is preserved exactly by Git commit `4fe6611feb512636811127c9580f556942a4ca81`; the browsable archive adjusts only asset/fragment resolution and indexing.
- Eclipse image assets are content-hashed under `assets/eclipse/`. Legal, help, cookbook and research routes are unchanged.

## Contents

```text
index.html
privacy.html
terms.html
terms-of-use.html
support.html
privacy/
terms/
support/
assets/
```

The package wheelhouse remains in `zhiluo20/pydev-wheelhouse`.

## Multidisciplinary Cookbook

Eight disciplines each offer six workflows in English and Chinese: 48 courses and 96 independent offline notebooks. The static catalog is generated from executed notebooks under `cookbook/`; authoring and verification instructions are in [cookbook-src/README.md](cookbook-src/README.md).

## Website maintenance

Canonical site: https://www.mecury.co.uk/vibeit-studio/. This directory is the source of truth for website, Help Center and Cookbook. The previous publishing snapshot is [856f015](https://github.com/zhiluo20/vibeit/tree/856f01551e7b320da2e4cbf85d6f05c3c46d151d). Existing feedback issues and Cloudflare Worker remain in [zhiluo20/vibeit](https://github.com/zhiluo20/vibeit); no API or account changes are required. Legacy /vibeit/ links are retained for compatibility. Historical QA receipts and downloadable scientific data/notebooks remain unchanged.
