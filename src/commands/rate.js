const { RATE_TO_CODE, CODE_TO_RATE } = require('../config/device')

async function getRate(send, prof) {
  const r = await send([0x02, 0x01, 0x80, prof])
  return CODE_TO_RATE[r[8]]
}
async function setRate(send, prof, hz) {
  const code = RATE_TO_CODE[hz]
  if (code === undefined) throw new Error(`bad rate: ${hz}`)
  await send([0x02, 0x01, 0x00, prof, code])
}
module.exports = { getRate, setRate }
