const { SLEEP_OFF } = require('../config/device')
const { u16, fromU16 } = require('../utils/bytes')
async function getSleep(send, prof) {
  const r = await send([0x03, 0x00, 0x87, prof])
  const seconds = fromU16(r[8], r[9])
  return seconds === SLEEP_OFF ? 'off' : Math.round(seconds / 60)
}
async function setSleep(send, prof, minutes) {
  const seconds = minutes === 'off' ? SLEEP_OFF : minutes * 60
  await send([0x03, 0x00, 0x07, prof, ...u16(seconds)])
}
module.exports = { getSleep, setSleep }