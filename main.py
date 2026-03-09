bearing = 0

def on_forever():
    global bearing
    bearing = input.compass_heading()
    if bearing < 200 and bearing > 170:
        basic.show_string("S")
    if bearing > 350 and bearing > 160:
        basic.show_string("N")
    if bearing < 110 and bearing > 80:
        basic.show_string("E")
    if bearing < 280 and bearing > 260:
        basic.show_string("w")
    else:
        basic.show_string(" ")


# funktion die aufgerufen wird wenn knopf a gedrückt
def on_button_pressed_a():
    basic.show_leds("""
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    """)
basic.forever(on_forever)


# aufruf um wenn knopf A gedrückt wird
input.on_button_pressed(Button.A, on_button_pressed_a)