function Header({ name }) {
  return <h1>{name}</h1>
}

function Part({ part }) {
  return <p>{part.name} <strong>{part.exercises}</strong></p>
}

function Content({ parts }) {
  return parts.map(part => <Part key={part.name} part={part} />)
}

function Total({ parts }) {
  const count = parts.reduce((sum, part) => sum + part.exercises, 0)
  return <footer>Number of exercises <strong>{count}</strong></footer>
}

export default function App() {
  const course = {
    name: 'Half Stack application development',
    parts: [
      { name: 'Fundamentals of React', exercises: 10 },
      { name: 'Using props to pass data', exercises: 7 },
      { name: 'State of a component', exercises: 14 },
    ],
  }

  return (
    <>
      <Header name={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </>
  )
}
