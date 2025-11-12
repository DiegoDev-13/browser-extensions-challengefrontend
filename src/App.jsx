import { useState } from "react"
import { CardContainer } from "./components/CardContainer"
import { Filters } from "./components/Filters"
import { Header } from "./components/Header"

function App() {

  const [filter, setFilter] = useState('All') // 'All' 'Active' 'Inactive'

  return (
    <main className="light-gradient dark:dark-gradient min-h-screen flex flex-col items-center">
      <section className="w-[343px] my-6 md:w-2xl xl:w-[1170px]">
        <Header/>
        <Filters filter={filter} setFilter={setFilter}/>
        <CardContainer filter={filter}/>
      </section>
    </main>
  )
}

export default App
