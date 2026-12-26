# Prompts for Antigravity

Open a terminal in this folder, run `agy`, and paste one of these. Do them roughly in order. Work on one thing per chat, and look at the result before moving on.

## 1. Get to know the project

> Read AGENTS.md, DESIGN.md and CONTENT-TODO.md. Then explain in simple words how this site works and which file I edit to change my headline. Don't change anything.

## 2. Fix the facts

> Go through CONTENT-TODO.md with me, one question at a time. After each answer, update the site and tick the item. Don't guess any answer.

## 3. Make the headline mine

> Ask me five short questions about what I build and what work I want next. Then suggest four headlines for content/site.ts, each under 15 words, that only I could use. Don't change the file until I choose one.

## 4. Improve a project page

> Use the write-project-story skill on BillFlow. The code is at https://github.com/YASHD119/saas-billing. Interview me first.

Repeat this for Socialify, then for the school CRM once you have permission.

## 5. Add a project

> Use the add-project skill for this repo: [link]. Keep it as a draft.

## 6. Add a good screenshot

> BillFlow's card shows steps instead of a picture. Help me run the app locally with made-up data and take a 1440x900 screenshot of the dashboard. Add it as the cover with alt text, then show me both versions of the card.

## 7. Add one personal touch

> I led my college dance team. Suggest three small ways to show that on the site that follow DESIGN.md. Describe each in two sentences, with what could go wrong. Don't build until I choose.

## 8. Borrow from a site I like

> Use the design-review skill. I like this site: [link]. Tell me which one idea from it would help mine most, and what to leave out. Don't build yet.

## 9. Make a diagram people can play with

> On the BillFlow page, I want readers to switch between two businesses and see which invoices the server returns. Plan it first: what it shows, how it works on a phone, and what a reader without JavaScript sees.

## 10. Practise for interviews

> Read my BillFlow page and its code. Act as an interviewer and ask me about it, one question at a time. Tell me when my answer doesn't match the code. At the end, list the sentences on the page that I couldn't explain.

This is worth doing for every project. If you can't explain a line, change the line.

## 11. Before sharing the link

> Use the prelaunch-check skill and give me the two lists.

## When something goes wrong

> This is the error: [paste]. Find the cause before changing anything, tell me in simple words, then make the smallest fix.

> I don't like your last change. Show me what changed, then undo only that.

## Habits that help

- Ask for a plan first when the change is bigger than one file.
- Say what you want to happen, not only "make it better".
- Commit when something works: `git add -A && git commit -m "Add school CRM page"`. Then you can always go back.
- If it writes a sentence you wouldn't say, tell it. This site has to sound like you.
