import { useState } from 'react'

function Button({ text, onClick }) {
  return <button onClick={onClick}>{text}</button>
}

function StatisticLine({ label, value }) {
  return <tr><th scope="row">{label}</th><td>{value}</td></tr>
}

function Statistics({ good, neutral, bad }) {
  const total = good + neutral + bad
  if (total === 0) return <p>No feedback given</p>

  return (
    <table>
      <tbody>
        <StatisticLine label="good" value={good} />
        <StatisticLine label="neutral" value={neutral} />
        <StatisticLine label="bad" value={bad} />
        <StatisticLine label="all" value={total} />
        <StatisticLine label="average" value={((good - bad) / total).toFixed(2)} />
        <StatisticLine label="positive" value={(100 * good / total).toFixed(2) + ' %'} />
      </tbody>
    </table>
  )
}

export default function App() {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <>
      <h1>Give feedback</h1>
      <Button text="good" onClick={() => setGood(count => count + 1)} />
      <Button text="neutral" onClick={() => setNeutral(count => count + 1)} />
      <Button text="bad" onClick={() => setBad(count => count + 1)} />
      <h2>Statistics</h2>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </>
  )
}
