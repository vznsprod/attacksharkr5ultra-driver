const { DPI_MIN, DPI_MAX, DPI_STEP } = require('../config/device')
const rate = require('../commands/rate')
const dpi = require('../commands/dpi')
const sleep = require('../commands/sleep')

module.exports = [
  {
    key: 'rate',
    label: 'Rate',
    options: [125, 250, 500, 1000, 2000, 4000, 8000],
    format: (v) => `${v} hz`,
    get: rate.getRate,
    set: rate.setRate,
  },
  {
    key: 'dpi',
    label: 'DPI',
    min: DPI_MIN,
    max: DPI_MAX,
    step: DPI_STEP,
    bigStep: 400,
    format: (v) => `${v}`,
    get: dpi.getDpi,
    set: dpi.setDpi,
  },
  {
    key: 'sleep',
    label: 'Sleep',
    options: ['off', 1, 2, 3, 5, 10, 15, 30],
    format: (v) => (v === 'off' ? 'off' : `${v}m`),
    get: sleep.getSleep,
    set: sleep.setSleep,
  },
]