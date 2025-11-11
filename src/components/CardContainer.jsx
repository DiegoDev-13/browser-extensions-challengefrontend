import { Card } from "./Card"
import data from '../../data.json'

export const CardContainer = () => {
  return (
    <div className="flex flex-col gap-4">
        {
          data.map(item => (
              <Card key={item.name} data={item} />
            )
          )
        }
    </div>
  )
}