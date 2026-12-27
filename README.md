# AI Business Toolkit

Compare prices, plan seven days of content and prepare AI prompts for your business. The tools run in your browser without an account or API key.

**[Open the dashboard](https://ai-business-toolkit-beta.vercel.app/?lang=en#dashboard)** · [بالعربية](https://ai-business-toolkit-beta.vercel.app/?lang=ar#dashboard) · [En français](https://ai-business-toolkit-beta.vercel.app/?lang=fr#dashboard)

![Example dashboard showing USD 205 profit on 20 sales at USD 15](docs/dashboard.webp)

## Try one task

| Goal | Start here | What to check |
| --- | --- | --- |
| Compare prices | [Dashboard](https://ai-business-toolkit-beta.vercel.app/?lang=en#dashboard) | Select 18 instead of 15. Example profit changes from 205 to 262 USD at 20 sales. |
| Plan a café video | [Prompt Studio](https://ai-business-toolkit-beta.vercel.app/?lang=en#studio) | Choose Social, Try an example and Reel. Copy the prompt for a 15-second video. |
| Export seven prompts | [Weekly planner](https://ai-business-toolkit-beta.vercel.app/?lang=en#planner) | Complete the brief above the planner, choose a date and download the CSV. |
| Explore an offer | [Business ideas](https://ai-business-toolkit-beta.vercel.app/?lang=en#ideas) | Choose a customer group and offer. Try the suggested first test. |

[دليل بالعربية](docs/start-ar.md) · [Guide en français](docs/start-fr.md)

## Share and give feedback

[Copy a tool link](https://ai-business-toolkit-beta.vercel.app/#share) with only the language and tool. Exported files and prompts can contain your own details.

What did you try, and where did you get stuck? Use fictional examples in public GitHub feedback. [English](https://github.com/6zyfh4hmyc-code/ai-business-toolkit/issues/new?template=feedback-en.yml) · [العربية](https://github.com/6zyfh4hmyc-code/ai-business-toolkit/issues/new?template=feedback-ar.yml) · [Français](https://github.com/6zyfh4hmyc-code/ai-business-toolkit/issues/new?template=feedback-fr.yml)

## Compare prices in the dashboard

The initial figures are an example. Select **Edit inputs** to set your own volume, price and costs. Select a bar to preview a price and review the cost breakdown. **Use this price** updates the calculator. All scenarios assume the same unit sales. They do not predict demand.

## Check an idea and its price

Select Business ideas and combine four audiences with three offer types. Each suggestion includes a first test. Use in brief opens a launch prompt. Restore previous brief returns to the original fields and format.

In Profit & pricing, enter your costs, fees, units sold and desired margin. The example uses fictitious amounts. Changing USD, DZD or EUR changes the display only. [See the calculation and assumptions](docs/getting-started.md#check-your-price).

## Build a weekly content calendar

Open index.html, enter a brief or try the example, then follow **Plan a week**. Choose any start date and personalize the seven suggested ideas. Copy individual prompts or download a CSV with dates, formats, ideas and complete prompts for Excel or Google Sheets. Each language keeps its own edits until the page closes. Export before reloading.

## Use Prompt Studio offline

![A café video prompt](docs/studio.webp)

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
