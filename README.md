# attacksharkr5ultra-driver
This is an unofficial driver for the Attack Shark R5 Ultra mouse.

![photo](/assets/1.jpg)

# stack
nodejs, node-hid, @inquirer/prompts

## how this was made

Based on the [official driver](https://www.xvalleyinno.top/AttackShark/) for the Attack Shark R5 Ultra mouse;
the protocol was figured out by reading the official web driver’s code

# Features
- rate settings
- dpi settings
- sleep settings
- select profile
- show battery percent
- anglesnap, ripple, motion sync, comp. mode toggles

# installing

1. clone repository
```
git clone https://github.com/vznsprod/attacksharkr5ultra-driver && cd attacksharkr5ultra-driver
```
2. install deps
```
npm install
```
3. start
```
npm run start
```

## AI disclosure
AI was used to assist with reverse engineering the website (protocols), obtaining the bytes to be sent, and providing some guidance on how to correctly send the packets.

## disclaimer
tested only on firmware version 0.0.12.0

## protocols
[protocols.md](/protocols.md)