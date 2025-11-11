import { Button } from "./Button"

export const Filters = () => {
  return (
    <div className="mb-6">
        <h2 className="dark:text-Neutral-0 text-[2.125rem] font-bold mb-6 text-center">Extensions List</h2>
        <div className="flex items-center justify-around">
            <Button>Alll</Button>
            <Button>Active</Button>
            <Button>Invactive</Button>
        </div>
    </div>
  )
}