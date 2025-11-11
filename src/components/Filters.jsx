import { Button } from "./Button"

export const Filters = () => {
  return (
    <div className="mb-6 md:flex md:justify-between md:items-center md:my-10">
        <h2 className="dark:text-Neutral-0 text-[2.125rem] font-bold mb-6 text-center md:mb-0">Extensions List</h2>
        <div className="flex items-center justify-around md:gap-4">
            <Button>Alll</Button>
            <Button>Active</Button>
            <Button>Invactive</Button>
        </div>
    </div>
  )
}