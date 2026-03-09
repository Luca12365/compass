let bearing = 0
//  funktion die aufgerufen wird wenn knopf a gedrückt
basic.forever(function on_forever() {
    
    bearing = input.compassHeading()
    if (bearing < 200 && bearing > 170) {
        basic.showString("S")
    }
    
    if (bearing > 350 && bearing > 160) {
        basic.showString("N")
    }
    
    if (bearing < 110 && bearing > 80) {
        basic.showString("E")
    }
    
    if (bearing < 280 && bearing > 260) {
        basic.showString("w")
    } else {
        basic.showString(" ")
    }
    
})
//  aufruf um wenn knopf A gedrückt wird
input.onButtonPressed(Button.A, function on_button_pressed_a() {
    basic.showLeds(`
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    `)
})
