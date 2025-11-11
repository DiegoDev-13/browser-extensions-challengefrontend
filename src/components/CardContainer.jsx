import { Card } from "./Card"
import data from '../../data.json'
import { useState } from "react"

export const CardContainer = ({filter}) => {

  const [extensions, setExtensions] = useState(data)

  let filterExtensions = [];

  if(filter === 'Active') {
    filterExtensions = extensions.filter(item => item.isActive)
  } else if(filter === 'Invactive') {
    filterExtensions = extensions.filter(item => !item.isActive)
  }else if(filter === 'All') {
    filterExtensions = extensions
  }
  

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
        {
          filterExtensions.map(item => (
              <Card setExtensions={setExtensions} extensions={extensions} key={item.name} data={item} />
            )
          )
        }
    </div>
  )
}