// Stops a publish if visible content has leftovers or private details in it.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const problems = []
const PHONE = /(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/

function checkText(file, text) {
  if (/\bTODO\b/.test(text)) problems.push(`${file}: still has a TODO`)
  if (/lorem ipsum/i.test(text)) problems.push(`${file}: has placeholder text`)
  if (PHONE.test(text)) problems.push(`${file}: looks like it has a phone number`)
}

checkText('content/site.ts', fs.readFileSync('content/site.ts', 'utf8'))

const dir = 'content/projects'
for (const name of fs.readdirSync(dir).filter((n) => n.endsWith('.mdx') && !n.startsWith('_'))) {
  const file = path.join(dir, name)
  const raw = fs.readFileSync(file, 'utf8')
  const { data, content } = matter(raw)
  if (data.draft === true) {
    console.log(`draft, hidden:  ${file}`)
    continue
  }
  checkText(file, raw)
  for (const image of [data.cover, ...[...content.matchAll(/src="(\/[^"]+)"/g)].map((m) => m[1])]) {
    if (image && !fs.existsSync(path.join('public', image))) problems.push(`${file}: ${image} is not in public/`)
  }
}

if (problems.length) {
  console.error(`\nFix these before publishing:\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log('Content check passed')
