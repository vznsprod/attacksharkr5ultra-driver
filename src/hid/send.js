const { TARGET, STATUS } = require('../config/device')
const sleep = require('../utils/sleep')

function createSender(dev) {
  let queue = Promise.resolve()
  
  async function transfer(bytes) {
    const pack = new Array(64).fill(0)
    pack[2] = TARGET // ??
    bytes.forEach((b, i) => (pack[3 + i] = b))

    for (let att = 0; att < 10; att++) {
      dev.sendFeatureReport([0x00, ...pack])
      await sleep(50) // хз как по другому сделать
      for (let poll = 0; poll < 30; poll++) {
        const resp = dev.getFeatureReport(0, 65)
        const status = resp[1]
        if (status === STATUS.OK || status === STATUS.OK_ALT) return resp
        if (status > STATUS.OK) break;
        await sleep(50)
      }
      await sleep(50)
    }
    throw new Error('mouse not resp')
  }
  return function send(bytes) {
    const task = queue.then(() => transfer(bytes))
    queue = task.catch(() => { })
    return task
  }
}

module.exports = { createSender }
