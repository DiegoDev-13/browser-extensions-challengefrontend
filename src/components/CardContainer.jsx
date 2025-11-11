import { Card } from "./Card"
import data from '../../data.json'

export const CardContainer = () => {

  console.log(data)

  return (
    <div className="">
        {
          data.map(item => (
              <Card key={item.name} data={item} />
            )
          )
        }
    </div>
  )
}