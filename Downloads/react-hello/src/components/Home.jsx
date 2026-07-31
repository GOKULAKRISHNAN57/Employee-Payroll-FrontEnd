import { useState } from 'react'

function Home() {
  // State for one-way data binding
  const [message] = useState('Hello World! Welcome to React 👋')

  // State for event binding (click counter)
  const [count, setCount] = useState(0)

  // State for two-way data binding (input field)
  const [name, setName] = useState('')

  const handleIncrement = () => setCount(count + 1)
  const handleNameChange = (e) => setName(e.target.value)

  return (
    <div className="home">
      <h1>HelloWorld App</h1>

      {/* One-way data binding: state -> UI */}
      <section>
        <h3>1. One-Way Data Binding</h3>
        <p>{message}</p>
      </section>

      {/* Event binding: UI event -> state update */}
      <section>
        <h3>2. Event Binding</h3>
        <p>Button clicked: {count} times</p>
        <button onClick={handleIncrement}>Click Me</button>
      </section>

      {/* Two-way data binding: input <-> state */}
      <section>
        <h3>3. Two-Way Data Binding</h3>
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Type your name"
        />
        <p>Hello, {name || 'Stranger'}!</p>
      </section>
    </div>
  )
}

export default Home
