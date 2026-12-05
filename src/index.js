const { connect } = require('./hid/connect')
const { createSender } = require('./hid/send')
const { getProfile } = require('./commands/profile')
const { startApp } = require('./ui/app')

async function main() {
  const dev = connect()
  const send = createSender(dev)
  const profile = await getProfile(send)

  await startApp({
    send,
    profile,
    onExit: () => dev.close(),
  })
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})