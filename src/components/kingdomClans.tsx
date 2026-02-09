import React from 'react'
import { clanGameStore } from '../store/gameStore'
import { clanInterfaz } from '../store/clanInterfaz'



export default function KingdomClans({id, name, members, gold, affinity }: clanInterfaz ) {

    const activeClans = clanGameStore(state => state.activeClans)

    const setActiveClans = clanGameStore(state => state.setActiveClans)

    const setKingdomClans = clanGameStore(state => state.setKingdomClans)

    const kingdomGold = clanGameStore(state => state.kingdomGold)

    const feastCost = clanGameStore(state => state.feastCost)


    return (
        <div>
        <h3>{name}</h3>
        <p>Members : {members}</p>
        <p>Gold: {gold}</p>
        <p>Affinity: {affinity}</p>            
        </div>
    )
}