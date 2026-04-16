pins.digital_write_pin(DigitalPin.P8, 1)
pins.digital_write_pin(DigitalPin.P2, 0)
pins.digital_write_pin(DigitalPin.P14, 0)

def on_forever():
    if pins.digital_read_pin(DigitalPin.P20) == 0:
        basic.show_leds("""
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            """)
        for y in range(5):
            for x in range(5):
                led.unplot(x, y)
                music.play(music.tone_playable(262, music.beat(BeatFraction.HALF)),
                    music.PlaybackMode.IN_BACKGROUND)
                basic.pause(750)
        pins.digital_write_pin(DigitalPin.P8, 0)
        pins.digital_write_pin(DigitalPin.P14, 1)
        music.set_tempo(100)
        music._play_default_background(music.built_in_playable_melody(Melodies.RINGTONE),
            music.PlaybackMode.IN_BACKGROUND)
        for index in range(7):
            basic.show_leds("""
                . . . . .
                . . # . .
                . # # # .
                . . # . .
                . . # . .
                """)
            basic.pause(300)
            basic.show_leds("""
                . . . . .
                . . # . .
                . # # # .
                . . # . .
                . # . # .
                """)
            basic.pause(300)
        music.set_tempo(140)
        music._play_default_background(music.built_in_playable_melody(Melodies.RINGTONE),
            music.PlaybackMode.IN_BACKGROUND)
        for index2 in range(36):
            led.toggle(1, 4)
            led.toggle(2, 4)
            led.toggle(3, 4)
            basic.pause(200)
        basic.pause(200)
        pins.digital_write_pin(DigitalPin.P14, 0)
        pins.digital_write_pin(DigitalPin.P2, 1)
        basic.pause(3000)
        pins.digital_write_pin(DigitalPin.P2, 0)
        pins.digital_write_pin(DigitalPin.P8, 1)
    else:
        basic.clear_screen()
        basic.show_leds("""
            . # # # .
            # # . . #
            # . # . #
            # . . # #
            . # # # .
            """)
basic.forever(on_forever)
