// Use the release CI runs, even when Dependabot has just changed it.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const reader = readFileSync('.github/actions/reader/action.yml', 'utf8')
const pins = [...reader.matchAll(/^    - uses: octomation\/changelog-action@([a-f0-9]{40}) # v\d+\.\d+\.\d+$/gm)]
if (pins.length !== 1) throw new Error('expected one pinned changelog-action in .github/actions/reader/action.yml')
execFileSync('npx', ['--yes', '--ignore-scripts', `github:octomation/changelog-action#${pins[0][1]}`, 'check', '--root', '.'], { stdio: 'inherit' })
