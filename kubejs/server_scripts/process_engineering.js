// FVSTCraft - Process Engineering
// Optional industrial production routes.

ServerEvents.recipes(event => {

    // Pulp preparation

    event.custom({
        type: 'create:mixing',
        ingredients: [
            { item: 'mekanism:sawdust' },
            { item: 'mekanism:sawdust' },
            { item: 'mekanism:sawdust' },
            { item: 'mekanism:sawdust' },
            {
                type: 'neoforge:single',
                fluid: 'minecraft:water',
                amount: 250
            }
        ],
        results: [
            { id: 'kubejs:wood_pulp' }
        ],
        processingTime: 100
    }).id('fvstcraft:mixing/wood_pulp')


    // Paper pressing

    event.custom({
        type: 'create:pressing',
        ingredients: [
            { item: 'kubejs:wood_pulp' }
        ],
        results: [
            {
                id: 'minecraft:paper',
                count: 2
            }
        ]
    }).id('fvstcraft:pressing/paper')


    console.info('[FVSTCraft] Process recipes registered.')

})