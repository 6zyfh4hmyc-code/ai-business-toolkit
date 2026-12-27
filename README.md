# AI Business Toolkit

Build a reusable prompt for a small business in English, العربية or français. Prompt Studio runs locally in a browser, with no sign-in, API key or installation.

![Prompt Studio showing a short video brief for a café in Sétif](docs/studio.webp)

[Open the published version](https://ai-business-toolkit-beta.vercel.app) · [Suggest a feature or report an issue](https://github.com/6zyfh4hmyc-code/ai-business-toolkit/issues/new)

## Compare prices in the dashboard

The initial figures are an example. Select **Edit inputs** to set your own volume, price and costs. Select a bar to preview a price and review the cost breakdown. **Use this price** updates the calculator. All scenarios assume the same unit sales. They do not predict demand.

## Check an idea and its price

Select Business ideas and combine four audiences with three offer types. Each suggestion includes a first test. Use in brief opens a launch prompt. Restore previous brief returns to the original fields and format.

In Profit & pricing, enter your costs, fees, units sold and desired margin. The example uses fictitious amounts. Changing USD, DZD or EUR changes the display only. [See the calculation and assumptions](docs/getting-started.md#check-your-price).

## Build a weekly content calendar

Open index.html, enter a brief or try the example, then follow **Plan a week**. Choose any start date and personalize the seven suggested ideas. Copy individual prompts or download a CSV with dates, formats, ideas and complete prompts for Excel or Google Sheets. Each language keeps its own edits until the page closes. Export before reloading.

## Try a 15-second café video

1. Download this branch via **Code → Download ZIP**. Extract it and open **index.html** in a browser. Keep the CSS and all five JavaScript files beside it.
2. Choose **Social → Try an example → Reel**. Change the sample price and hours to your own.
3. Copy or save the prompt. Paste it into an assistant of your choice and check the result before sharing.

The app builds instructions locally. It never calls a model, posts content or executes automations. Reloading clears the form. Remove sensitive details before sharing a prompt.

**بالعربية** — فكّ الضغط وافتح index.html، اختار العربية ثم «التواصل» و«جرّب مثالًا». عدّل التفاصيل وانسخ البرومبت.

**En français** — Décompressez le dossier, ouvrez index.html et choisissez Français. Essayez Réseaux puis Reel et adaptez les faits avant de copier le texte.

## What you can build

| Task | Formats |
| --- | --- |
| Product | Listing, FAQ, taglines |
| Social | Instagram captions, Reel, carousel |
| Marketing | Weekly plan, launch, A/B test |
| Support | Reply, triage, help article |
| Email | Welcome, offer, follow-up |
| Automation | Workflow, n8n plan, Make plan |

[First project](docs/getting-started.md) · [Workflow checklist](workflows/README.md) · [Contributing](CONTRIBUTING.md) · [Changes](CHANGELOG.md)

## Original Markdown library

[Products](prompts/product-descriptions.md) · [Social media](prompts/social-media.md) · [Marketing](prompts/marketing.md) · [Support](prompts/customer-support.md) · [Email](prompts/email-marketing.md)

## Development

Use Node.js 22 or newer to run `node --test`. The site itself has no build step. Serve the repository root with any static web server or open index.html directly.

[MIT license](LICENSE)
