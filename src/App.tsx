import React, { useState, useEffect } from 'react'
import { clanGameStore } from './store/gameStore'

function App() {

  const kingdomClans = clanGameStore(state => state.kingdomClans)

  const setKingdomClans = clanGameStore(state => state.setKingdomClans)

  const kingdomGold = clanGameStore(state => state.kingdomGold)

  const setKingdomGold = clanGameStore(state => state.setKingdomGold)

  const clansAfinity = clanGameStore(state => state.clansAfinity)

  const setClansAfinity = clanGameStore(state => state.setClansAfinity)

  // const sumWithInitial = array1.reduce(
  //   (accumulator, currentValue) => accumulator + currentValue,
  //   initialValue,
  // );


  useEffect(() => {

    function affinityClan() {

      if (kingdomClans.length === 0) return 0

      const total = kingdomClans.reduce((acc, curr) => {

        return acc + curr.affinity

      }, 0)
      return Math.round(total / kingdomClans.length)

    }

    const clansAfinity = affinityClan()

    setClansAfinity(clansAfinity)

  }, [kingdomClans])

  const clansData = [

    { id: "1", name: "Black Wolf Clan", members: 97, gold: 130, affinity: 70 },
    { id: "2", name: "Red Raven Clan", members: 85, gold: 115, affinity: 55 },
    { id: "3", name: "Clan of Sadness", members: 62, gold: 67, affinity: 45 },
    { id: "4", name: "Golden Deer Clan", members: 31, gold: 38, affinity: 20 }

  ]


  useEffect(() => {

    setKingdomClans(clansData)

  }, [])

  console.log(kingdomClans)
  console.log(kingdomGold)

  function getStyles() {
    const styles = {

      page: {

        display: 'flex' as const,
        flexDirection: 'column' as const,
        alignItems: 'center',
        height: '100vh',
        paddingTop: '20px',
        background: 'blue',
        width: 'auto'

      },

      topRow: {
        justifyContent: 'center',
        gap: '20px',
        width: '100%',
        display: 'flex',
        padding: 20

      },

      square: {

        borderStyle: 'solid',
        padding: 20

    }


  }
  return styles
}

const styles = getStyles()

return (
  <>
    <div style={styles.page}>
      <div style={styles.topRow}>
        <div style={styles.square}>
          <h3>Kingdom Status</h3>
          <p>Gold: {kingdomGold}</p>
          <p>Affinity Average:{clansAfinity} </p>
        </div>
        <div style={styles.square}>
          <h3>Kingdom Status</h3>
          <p>Gold: {kingdomGold}</p>
          <p>Affinity Average:{clansAfinity} </p>
        </div>
      </div>
    </div>
  </>
)
}

export default App
