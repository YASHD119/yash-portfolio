---
name: write-project-story
description: Write or improve the text of a project page by interviewing Yash and checking the code. Use when he says write the story, improve this project page, explain this project, or turn resume bullets into a page.
---

# Write a project story

The reader is an engineer or a recruiter with two minutes. They want to know what was hard and how Yash thinks.

## 1. Read the code first

Find the most interesting real problem in it. Note the files that prove each claim.

## 2. Interview him

Ask one question at a time and wait. Good questions:

- What was the first version, and what was wrong with it?
- Which part took much longer than you expected? Why?
- What else did you consider, and why didn't you choose it?
- What broke? How did you find the cause?
- Which part did you build yourself?
- What would you do differently now?

If an answer is vague, ask for one example. Don't fill the gap yourself.

## 3. Write 250 to 500 words

1. **What it is**, in two sentences, without tech names.
2. **The hard part.** Use a heading that says what it is, such as "Keeping each business separate".
3. **How it works.** One `<Flow steps="A | B | C" caption="What the reader should notice." />`.
4. **What went wrong or what he chose**, with the reason.
5. **My part**, if others worked on it.

Skip a section when there is nothing true to say.

## 4. Check it

- Every claim comes from the code or from Yash's own words. List each number with its source. No source, no number.
- He can explain every sentence in an interview without notes.
- Read it aloud. Rewrite anything he would not say.
- Say what is limited: "harder to copy", not "impossible to copy".

Show him the text and what you left out. Set `draft: false` only when he says so.
