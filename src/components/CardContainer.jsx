import { Card } from "./Card"
import data from '../../data.json'

export const CardContainer = () => {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
        {
          data.map(item => (
              <Card key={item.name} data={item} />
            )
          )
        }
    </div>
  )
}