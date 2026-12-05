function toggle(cmd) {
  return {
    get: async (send, prof) => {
      const r = await send([0x02, 0x01, cmd | 0x80, prof])
      return r[8] ? 1:0 
    },
    set: async (send, prof, value) => {
      send([0x02, 0x01, cmd, prof, value ?1:0])
    }
  }
}
module.exports = {
  angleSnap: toggle(0x04),
  ripple: toggle(0x0a),
  motionSync: toggle(0x09),
  tracking: toggle(0x13),
}
