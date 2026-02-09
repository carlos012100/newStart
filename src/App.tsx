import React, { useState, useEffect } from 'react'
import { clanGameStore } from './store/gameStore'

function App() {

  const kingdomClans = clanGameStore(state => state.kingdomClans)

  const setKingdomClans = clanGameStore(state => state.setKingdomClans)

  const kingdomGold = clanGameStore(state => state.kingdomGold)

  const setKingdomGold = clanGameStore(state => state.setKingdomGold)

  const clansAfinity = clanGameStore(state => state.clansAfinity)

  const setClansAfinity = clanGameStore(state => state.setClansAfinity)

  const activeClans = clanGameStore(state => state.activeClans)
  const setActiveClans = clanGameStore(state => state.setActiveClans)

  // const sumWithInitial = array1.reduce(
  //   (accumulator, currentValue) => accumulator + currentValue,
  //   initialValue,
  // );


  useEffect(() => {

    function affinityClan() {

      if (activeClans.length === 0) return 0

      const total = activeClans.reduce((acc, curr) => {

        return acc + curr.affinity

      }, 0)
      return Math.round(total / activeClans.length)

    }

    const clansAfinity = affinityClan()

    setClansAfinity(clansAfinity)

  }, [activeClans])

  const clansData = [

    { id: "1", name: "Black Wolf Clan", members: 97, gold: 130, affinity: 70 },
    { id: "2", name: "Red Raven Clan", members: 85, gold: 115, affinity: 55 },
    { id: "3", name: "Clan of Sadness", members: 62, gold: 67, affinity: 45 },
    { id: "4", name: "Golden Deer Clan", members: 31, gold: 38, affinity: 20 }

  ]


  useEffect(() => {

    setKingdomClans(clansData)
    setActiveClans(clansData)

  }, [])

  console.log(kingdomClans)
  console.log(kingdomGold)

  const handleClick1 = () => {
    console.log("clicking")
  }
  const handleClick2 = () => {
    console.log("clicking")
  }
  const handleClick3 = () => {
    console.log("clicking")
  }

  function getStyles() {
    const styles = {

      page: {

        display: 'flex' as const,
        flexDirection: 'column' as const,
        alignItems: 'center',
        height: '100vh',
        paddingTop: '20px',
        background: 'blue',
        width: 'auto',
        backgroundColor: 'white',
        borderStyle: 'solid'

      },

      topRow: {
        gap: '20px',
        display: 'flex',
        padding: 20

      },

      square: {

        padding: 20,
        minWidth: '250px',
        justifyContent: 'center',
        flexDirection: 'column' as const,
        display: 'flex',
        alignItems: 'center',
        borderStyle: 'solid',
        width: '500px'

      },
      buttonRow: {
        display: "flex",
        gap: '20px'

      },
      button: {
        borderStyle: 'solid',
        borderColor: 'black'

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
            <p>Affinity Average:{clansAfinity}% </p>
          </div>
          <div style={styles.square}>
            <h3>Acount Master</h3>
            <div style={styles.buttonRow}>
              <button style={styles.button} onClick={handleClick1}>Collect Tax</button>
              <button style={styles.button} onClick={handleClick2}>Collect Tax</button>
              <button style={styles.button} onClick={handleClick3}>Collect Tax</button>
            </div>
            <p>Feast Cost: {kingdomGold}</p>
            <p>Active Clans: {activeClans.length} </p>
            <p>Current Gold: {kingdomGold}</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
