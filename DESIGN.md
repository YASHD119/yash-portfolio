# Design rules

Dark, calm and easy to read. The projects are the interesting part. The style comes from https://www.kathyainicreddy.com: its big headline, italic phrases, faint grid and large project cards. Its pixel sky, music player and tilted cards were left out on purpose.

## Colours (in `src/app/globals.css`)

| Name | Use |
|---|---|
| `bg`, `surface` | Page, cards |
| `line` | Borders and dividers |
| `text` | Headings and key values |
| `body` | Normal text |
| `muted` | Labels, dates, captions. Nothing should be darker than this |
| `accent` (amber) | Links, the italic phrases in the headline, hover borders, arrows |

There is one accent colour. To change the site's mood, change `accent`; don't add a second one.

## Type

- Schibsted Grotesk for almost everything, weights 400 and 500.
- Newsreader italic only for phrases in the home page headline, two at most.
- JetBrains Mono only for section names, code and the "How it works" line.
- Smallest size is `text-sm` (14px).

## Layout

- The page is `max-w-4xl`. Long text is `max-w-2xl` or less.
- Everything is left-aligned.
- Home order: headline, Now, Selected work, Experience, Tools, About, contact.
- Show 2 to 4 projects. A weak project makes the strong ones look weaker.

## Motion

- Hover changes a colour or a border. Nothing lifts, glows or tilts.
- Add an animation only if it explains how something works. Give it a still version for people who turn motion off.

## Don't add

Skill bars or percentages, trait tags such as "Problem solver", logo walls, typing effects, cursor effects, gradients, visitor counters or background music.

One personal detail is welcome if it is really about Yash, such as dance. Pick one and do it well.
