async function getProfile(send) {
  const r = await send([0x01, 0x00, 0x85])
  return r[7]
}
async function setProfile(send, id) {
  await send([0x01, 0x00, 0x05, id])
}
async function getProfileCount(send) {
  const r = await send([0x01, 0x00, 0x86])
  return r[7]
}
module.exports = { getProfile, setProfile, getProfileCount }
