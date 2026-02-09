import { clanInterfaz } from "./clanInterfaz";

import { create } from 'zustand';

interface GameStore {

    clan: clanInterfaz | undefined
    setClan: (clan: clanInterfaz) => void

    kingdomClans: clanInterfaz[]
    setKingdomClans: (kingdomClans: clanInterfaz[]) => void 

    kingdomGold : number
    setKingdomGold: (kingdomGold: number) => void

    clansAfinity : number | null
    setClansAfinity: (clansAfinity: number) => void

    activeClans: clanInterfaz[]
    setActiveClans: (clanInterfaz: clanInterfaz[]) => void

    feastCost: number
    setFeastCost: (feastCost: number) => void

}

export const clanGameStore = create<GameStore>((set) => ({

    clan: undefined,
    
    setClan: (clan) => set({ clan }),

    kingdomClans: [],

    setKingdomClans: (kingdomClans) => set({ kingdomClans}),

    kingdomGold: 300,

    setKingdomGold: (kingdomGold) => set({ kingdomGold }),

    clansAfinity: null,

    setClansAfinity: (clansAfinity) => set({ clansAfinity }),

    activeClans: [],
    setActiveClans: (activeClans) => set({ activeClans }),

    feastCost: 40,
    setFeastCost: (feastCost) => set({ feastCost })


}))



