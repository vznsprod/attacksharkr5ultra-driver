# Protocols

firmware 0.0.12.0
from: [official driver](https://www.xvalleyinno.top/AttackShark/)

## Device

- VID: `0x373E`
- PID: `0x0047` (dongle), `0x0046` (cable)
- settings interface: `interface 2`, usage page `0xFFFF`
- 64-byte feature report, no report ID

# Request

0 - always `00`

1 - always `00`

2 - target `00`(dongle), `02` mouse

3 - data length

4 - command group `00` general, `01` sensor, `03` buttons, `04` macros

5 - command `+0x80` = read (`00` write, `80` read)

6 - profile

7.. - data

unused bytes are `00`

## Response
0 - report ID `00` (added by hidraw)

1 - status

2 - `00`

3 - target (copy of request byte 2)

4 - length (copy of request byte 3)

5 - group (copy of request byte 4)

6 - command (copy of request byte 5)

7 - profile / first data byte

8.. - data

## Status(resp byte 1)

`A1` - ok +

`02` - ok(mb used by bootloader)

`A0` (below `A1`) - busy

`A2` (above `A1`) - not accepted

## Values

- 2-byte numbers are big-endian: 1600 = `06 40`
- polling rate codes: 125 = `08`, 250 = `04`, 500 = `02`, 1000 = `01`, 2000 = `20`, 4000 = `40`, 8000 = `80` (`10` is also read as 1000)
- DPI: 50..42000, step 50
- DPI stage index starts at 1, not 0
- profiles start at 1

## Commands

Bytes are request bytes 2..7+.

## General

`02 01 00 85` - read active profile → resp 7

`02 01 00 86` - read profile count → resp 7 (`03`)

`02 01 00 05 id` - set active profile (1..3)

`02 02 00 83` - read battery → resp 7 charging (`01` on cable), resp 8 percent

`02 10 00 81` - read firmware version → resp 8..11

`02 03 00 07 prof hi lo` - set sleep time in seconds, `FF FF` = off ~

`02 03 00 87 prof` - read sleep time → resp 8..9

`02 02 00 08 prof ms` / `88` - debounce

### Sensor

`02 02 01 00 prof code` - set polling rate

`02 02 01 80 prof` - read polling rate → resp 8

`02 1A 01 01 prof n` + n × `Xhi Xlo Yhi Ylo` - write DPI stages

`02 0A 01 81 prof` - read DPI stages → resp 8 count, from resp 9: 4 bytes per stage

`02 02 01 02 prof stage` - set active DPI stage (from 1)

`02 02 01 82 prof` - read active DPI stage → resp 8

`02 02 01 04 prof 0/1` / `84` - angle snap

`02 02 01 08 prof val` / `88` - LOD (value codes unknown)

`02 02 01 09 prof 0/1` / `89` - motion sync

`02 02 01 0A prof 0/1` / `8A` - ripple control

`02 02 01 0D prof 0/1` / `8D` - separate X/Y DPI

`02 02 01 13 prof 0/1` / `93` - tracking mode ("Hunting Shark Competitive Mode")

On/off commands (`04`, `09`, `0A`, `0D`, `13`): read value → resp 8, `00` off, `01` on.