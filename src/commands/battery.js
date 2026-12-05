async function getBattery(send) {
  const r = await send([0x02, 0x00, 0x83])
  return { percent: r[8], charging: r[7] === 1 }
}
module.exports = { getBattery }
