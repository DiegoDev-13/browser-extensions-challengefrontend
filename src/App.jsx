import { CardContainer } from "./components/CardContainer"
import { Filters } from "./components/Filters"
import { Header } from "./components/Header"

function App() {

  return (
    <main className="light-gradient dark:dark-gradient min-h-screen flex flex-col items-center">
      <section className="w-[343px] my-6">
        <Header/>
        <Filters/>
        <CardContainer/>
      </section>
    </main>
  )
}

export default App
