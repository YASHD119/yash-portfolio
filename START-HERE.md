# Start here

Hi Yash. This is a working first version of your portfolio. The design, two project pages and the setup are done. The words need you, because some facts are only in your head.

## 1. Run it (10 minutes)

You need [Node.js](https://nodejs.org) 20.9 or newer and Git. Accept the GitHub invite first.

```bash
git clone https://github.com/OmSDeshmukh/yash-portfolio.git
cd yash-portfolio
npm install
npm run dev
```

Open http://localhost:3000. You will also see the school CRM marked as a draft. Drafts are hidden on the published site.

## 2. Change something

Open `content/site.ts`, edit the headline and save. The page updates by itself.

| To change | Edit |
|---|---|
| Home page text, links, experience | `content/site.ts` |
| A project | `content/projects/<name>.mdx` |
| Colours and fonts | `src/app/globals.css`, after reading `DESIGN.md` |

## 3. Continue with Antigravity

Run `agy` in this folder. It reads `AGENTS.md` for the rules and `.agents/skills/` for four skills: add a project, write its story, review the design, and check before publishing.

Start with the first two prompts in [PROMPTS.md](PROMPTS.md). They take you through [CONTENT-TODO.md](CONTENT-TODO.md), which is the most important list here.

## 4. Put it online

1. Ask Om to transfer the repo to your GitHub account. Vercel needs the repo owner's access, and the site should be yours anyway.
2. Point your copy at the new address: `git remote set-url origin https://github.com/YASHD119/yash-portfolio.git`
3. Run `npm run check`. Continue only when it passes.
4. Sign in to [Vercel](https://vercel.com) with GitHub, choose **Add New > Project**, pick this repo and deploy. No settings need changing.
5. You get an address like `yash-portfolio.vercel.app`. Every push to `main` now updates the site.

If Vercel blocks a deploy because of the commit's author, make a small commit from your own account and push it.

## 5. Get your is-a.dev address

This is free, but volunteers review each request. Do it after the site is finished and online. They reject unfinished sites and templates with few changes.

**Do this part yourself, without Antigravity.** The project does not accept AI-generated requests, and says so in its [rules for agents](https://github.com/is-a-dev/register/blob/main/AGENTS.md). You may ask Antigravity to explain a word you don't know.

1. **Choose a name.** On 26 December 2026, `yashdeshmukh`, `yash-deshmukh` and `yashd` had no entry. `yash` was taken. Check again in the [domains folder](https://github.com/is-a-dev/register/tree/main/domains).
2. **Add the domain in Vercel.** In your project, open **Settings > Domains** and add `yourname.is-a.dev`. Turn off the redirect to `www`. Vercel then shows the DNS records it needs. Keep that page open.
3. **Follow the official guide** for the two small files you need: [is-a.dev with Vercel](https://github.com/is-a-dev/docs/blob/main/src/guides/vercel.md). One points the name to Vercel and the other proves that you own it. Copy the values from your Vercel page, not from the guide's example.
4. **Fork [the register repo](https://github.com/is-a-dev/register)**, add both files in `domains/`, and open a pull request. Fill in the whole template and don't delete any of it. For the preview link, use your `vercel.app` address.
5. **Watch the pull request.** If a reviewer asks for a change, make it in the same pull request. Review times vary.
6. **After it is merged**, check that Vercel shows the domain as valid. Then set `url` in `content/site.ts` to the new address and push.

## If you get stuck

Copy the full error into Antigravity with the "When something goes wrong" prompt from `PROMPTS.md`, or ask Om.
