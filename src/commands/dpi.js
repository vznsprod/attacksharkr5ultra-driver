const { DPI_MAX, DPI_MIN, DPI_STEP } = require('../config/device')
const { u16, fromU16 } = require('../utils/bytes')

function normalize(dpi) {
  return Math.min(Math.max(Math.round(dpi / DPI_STEP) * DPI_STEP, DPI_MIN), DPI_MAX)
}
async function getStages(send, prof) {
  const r = await send([0x0a, 0x01, 0x81, prof])
  const c = r[8]
  const stages = []
  for (let i = 0; i < c; i++) {
    const b = 9 + i * 4 
    stages.push(fromU16(r[b], r[b+1]))
  }
  return stages
}
async function setStages(send, prof, stages) {
  const data = stages.map(normalize).flatMap((d) => [...u16(d), ...u16(d)])
  await send([0x1a, 0x01, 0x01, prof, stages.length, ...data])
}
async function getActiveStage(send, prof) {
  const r = await send([0x02, 0x01, 0x82, prof])
  return r[8]
}
async function setActiveStage(send, prof, stage) {
  await send([0x02, 0x01, 0x02, prof, stage])
}
async function getDpi(send, prof) {
  const stages = await getStages(send, prof)
  const active = await getActiveStage(send, prof)
  return stages[active - 1] ?? stages[0]
}
async function setDpi(send, prof, dpi) {
  const stages = await getStages(send, prof)
  let active = await getActiveStage(send, prof)
  if (stages.length === 0) { stages.push(dpi); active = 1 }
  else if (active < 1 || active > stages.length) active = 1
  stages[active - 1] = dpi
  await setStages(send, prof, stages)
  await setActiveStage(send, prof, active)
}

module.exports = { getStages, getActiveStage, setStages, setActiveStage, getDpi, setDpi, normalize }