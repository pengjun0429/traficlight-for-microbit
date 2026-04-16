pins.digitalWritePin(DigitalPin.P8, 1)
pins.digitalWritePin(DigitalPin.P2, 0)
pins.digitalWritePin(DigitalPin.P14, 0)
basic.forever(function on_forever() {
    if (pins.digitalReadPin(DigitalPin.P20) == 0) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
        for (let y = 0; y < 5; y++) {
            for (let x = 0; x < 5; x++) {
                led.unplot(x, y)
                music.play(music.tonePlayable(262, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
                basic.pause(750)
            }
        }
        pins.digitalWritePin(DigitalPin.P8, 0)
        pins.digitalWritePin(DigitalPin.P14, 1)
        music.setTempo(100)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Ringtone), music.PlaybackMode.InBackground)
        for (let index = 0; index < 7; index++) {
            basic.showLeds(`
                . . . . .
                . . # . .
                . # # # .
                . . # . .
                . . # . .
                `)
            basic.pause(300)
            basic.showLeds(`
                . . . . .
                . . # . .
                . # # # .
                . . # . .
                . # . # .
                `)
            basic.pause(300)
        }
        music.setTempo(140)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Ringtone), music.PlaybackMode.InBackground)
        for (let index2 = 0; index2 < 36; index2++) {
            led.toggle(1, 4)
            led.toggle(2, 4)
            led.toggle(3, 4)
            basic.pause(200)
        }
        basic.pause(200)
        pins.digitalWritePin(DigitalPin.P14, 0)
        pins.digitalWritePin(DigitalPin.P2, 1)
        basic.pause(3000)
        pins.digitalWritePin(DigitalPin.P2, 0)
        pins.digitalWritePin(DigitalPin.P8, 1)
    } else {
        basic.clearScreen()
        basic.showLeds(`
            . # # # .
            # # . . #
            # . # . #
            # . . # #
            . # # # .
            `)
    }
    
})
