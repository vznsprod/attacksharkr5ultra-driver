const { select, number } = require('@inquirer/prompts')
const settings = require('../settings/list')
const { getBattery } = require('../commands/battery')
const { getProfileCount, setProfile } = require('../commands/profile')

async function load(ctx, values) {
  for (const s of settings) {
    values[s.key] = await s.get(ctx.send, ctx.profile).catch(() => null)
  }
}

async function startApp(ctx) {
  const values = {}
  const profileCount = await getProfileCount(ctx.send).catch(() => 1)
  await load(ctx, values)
  for (const s of settings) {
    values[s.key] = await s.get(ctx.send, ctx.profile).catch(() => null)
  }

  while (true) {
    console.clear()
    const bat = await getBattery(ctx.send).catch(() => null)
    const batTxt = bat ? `${bat.percent}%${bat.charging ? '⚡' : ''}` : '-'
    console.log(`attack shark r5 ultra driver, profile: ${ctx.profile}, battery: ${batTxt}`)
    const key = await select({
      message: 'Settings',
      choices: [
        { name: `${'Profile'.padEnd(18)} ${ctx.profile}`, value: 'profile' },
        ...settings.map((s) => ({
          name: `${s.label.padEnd(18)} ${values[s.key] == null ? '—' : s.format(values[s.key])}`,
          value: s.key,
        })),
        { name: 'exit', value: 'exit' },
      ],
    })

    if (key === 'exit') break
    const s = settings.find((x) => x.key === key)
    if (key === 'profile') {
      const id = await select({
        message: 'Profile',
        choices: Array.from({ length: profileCount }, (_, i) => ({ name: `Profile ${i + 1}`, value: i + 1 })),
        default: ctx.profile,
      })
      await setProfile(ctx.send, id)
      ctx.profile = id
      await load(ctx, values)
      continue
    }

    const value = s.options
      ? await select({
          message: s.label,
          choices: s.options.map((o) => ({ name: s.format(o), value: o })),
          default: values[key],
        })
      : await number({ message: `${s.label} (${s.min}–${s.max})`, min: s.min, max: s.max, step: s.step, default: values[key] })

    try {
      await s.set(ctx.send, ctx.profile, value)
      values[key] = value
    } catch (e) {
      console.log(`err: ${e.message}`)
      await new Promise((r) => setTimeout(r, 1500))
    }
  }

  ctx.onExit?.()
}

module.exports = { startApp }