// FVSTCraft - Food unification
// Preserve all original items and production methods.

ServerEvents.tags('item', event => {

    const flour = [
        'create:wheat_flour',
        'farm_and_charm:flour'
    ]

    const dough = [
        'create:dough',
        'farmersdelight:wheat_dough',
        'farm_and_charm:dough'
    ]

    const flourTags = [
        'c:flour',
        'c:flours',
        'bakery:flour',
        'farm_and_charm:flour'
    ]

    const doughTags = [
        'c:dough',
        'c:doughs',
        'c:foods/dough',
        'bakery:dough',
        'farm_and_charm:dough'
    ]

    flourTags.forEach(tag => {
        event.add(tag, flour)
    })

    doughTags.forEach(tag => {
        event.add(tag, dough)
    })

    // Allow industrial salt in culinary recipes.
    event.add('c:salt', 'mekanism:salt')   

    console.info('[FVSTCraft] Food tags unified.')
})