# Things only Yash can answer

The first version was written from your resume and your public GitHub code. Claims the code didn't support were left out. Tick these off as you go.

## Before the site goes live

- [ ] **BillFlow, your part.** The repo has five commits by a teammate and one by you, for PDF invoices. The page says exactly that. If you built more, for example while sharing a laptop, change "My part". Ask your teammate if they want to be named and linked.
- [ ] **BillFlow, dates.** Your resume says June 2026 to now. The code was last pushed in April 2026. Make the two match.
- [ ] **Astraquant AI.** Ask Sanna Innovations if you may name the product and describe your work. If not, write "a trading platform".
- [ ] **Socialify.** Check that the moderation and AWS parts are described correctly. Was it a team project? The page only says "College project".
- [ ] **Socialify, "AI-powered".** Your resume says this, but the moderation in the repo is OCR plus a list of word patterns. If a newer version uses a model, push it. If not, change the resume, because an interviewer can read the code.
- [ ] **Email.** The site shows your college address. If it will stop working after graduation, change it in `content/site.ts`.
- [ ] **LinkedIn.** Add the link in `content/site.ts`.
- [ ] **Resume PDF.** Export one without your phone number, save it as `public/resume.pdf` and set `resume: '/resume.pdf'`.

## Resume numbers left out

Use one only if you can say how it was measured.

- [ ] BillFlow: 15+ tenants, 50+ test cases (the repo has no tests), PDF in under 3 seconds, 200+ invoices, 40% less effort, 99%+ uptime, loads in under 2 seconds
- [ ] Socialify: 500+ uploads, 1,000+ interactions, 95%+ moderation accuracy

An interviewer may ask about any of these, so it is worth fixing the resume too.

## School CRM (currently a draft)

This may be your strongest project: 26 commits, all yours.

- [ ] **Check this first.** The public GitHub repo has the school's course PDFs in `public/materials/`. Anyone can download them there, without signing in. Ask the school whether that is allowed. If not, make the repo private, then remove the files from it and from the deployed site.
- [ ] Ask the school if you may show the project and use its name.
- [ ] Finish the TODO lines in `content/projects/school-crm.mdx`.

## Later

- [ ] Think-Board is on your resume but not on your GitHub. Add it only if it shows something the others don't.
- [ ] Add a README to the BillFlow and Socialify repos. People will click through.
