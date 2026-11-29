
 // FVSTCraft - Fuel unification
 // TFMG is the primary petroleum industry.
 // Diesel Generators provides engines and renewable fuels.

ServerEvents.tags('fluid', event => {

    event.add('c:crude_oil', [
        'tfmg:crude_oil',
        'tfmg:flowing_crude_oil'
    ])

    event.add('c:diesel', [
        'tfmg:diesel',
        'tfmg:flowing_diesel'
    ])

    event.add('c:gasoline', [
        'tfmg:gasoline',
        'tfmg:flowing_gasoline'
    ])

    console.info('[FVSTCraft] Fuel tags unified.')
})

ServerEvents.recipes(event => {

    // Disable the competing petroleum refining route.
    event.remove({
        id: 'createdieselgenerators:distillation/crude_oil'
    })

    event.remove({
        id: 'createdieselgenerators:distillation/superheated_crude_oil'
    })

    // Disable redundant oil production equipment.
    event.remove({
        id: 'createdieselgenerators:crafting/oil_scanner'
    })

    event.remove({
        id: 'createdieselgenerators:crafting/pumpjack_bearing'
    })

    event.remove({
        id: 'createdieselgenerators:crafting/pumpjack_head'
    })

    event.remove({
        id: 'createdieselgenerators:crafting/distillation_controller'
    })

    console.info('[FVSTCraft] Petroleum recipes adjusted.')
})
