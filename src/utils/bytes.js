const u16 = (value) => [(value >> 8) & 0xff, value & 0xff]
const fromU16 = (hi, lo) => (hi << 8) | lo
const hex = (arr, len = 24) => Buffer.from(arr.slice(0, len)).toString(
  "hex"
)

module.exports = { u16, fromU16, hex }