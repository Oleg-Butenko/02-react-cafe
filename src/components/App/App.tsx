import css from './App.module.css'
import CafeInfo from '../CafeInfo/CafeInfo.tsx'
import type { Votes, VoteType } from '../../types/votes.ts'
import { useState } from 'react'
import VoteOptions from '../VoteOptions/VoteOptions.tsx'
import VoteStats from '../VoteStats/VoteStats.tsx'
import Notification from '../Notification/Notification.tsx'

function App() {
  const [votes, setVotes] = useState<Votes>({ bad: 0, good: 0, neutral: 0 })
 
  const handleVote = (type: VoteType) => {
    setVotes({
      ...votes,
      [type]: votes[type] + 1,
    })
  }

  const totalVotes = votes.good + votes.neutral + votes.bad

  const positiveRate = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0

  const resetVotes = () => {
    setVotes({ bad: 0, good: 0, neutral: 0 })
  }
  return (
    <div className={css.app}>
      <CafeInfo />
      <VoteOptions canReset={totalVotes > 0} onVote={handleVote} onReset={resetVotes} />
      {totalVotes > 0 ? (
        <VoteStats positiveRate={positiveRate} totalVotes={totalVotes} votes={ votes } />
      ): <Notification/>}
    </div>
  )
}

export default App
