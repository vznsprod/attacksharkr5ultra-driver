const HID = require('node-hid')
const { VID, PIDS, INTERFACE } = require('../config/device')

function connect() {
  const device = HID.devices().find((d) => d.vendorId === VID && PIDS.includes(d.productId) && d.interface === INTERFACE)
  if (!device) throw new Error('mouse not found')
  return new HID.HID(device.path)
}
module.exports = { connect }