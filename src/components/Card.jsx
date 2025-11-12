import { Toggle } from 'rsuite';

import 'rsuite/Toggle/styles/index.css';
import { Button } from './Button'

export const Card = ({data, extensions, setExtensions}) => {

  const onToggle = () => {
    const currentExtension = extensions.filter(item => item.name === data.name)[0]

    const updateExtension = {...currentExtension, isActive: !currentExtension.isActive}

    const newExtension = extensions.map(item => {
      if(item.name === data.name) {
        item = updateExtension
      }
      return item
    })

    setExtensions(newExtension)
  }

  const removeExtension = () => {
    const updateExtension = extensions.filter(item => item.name !== data.name)
    setExtensions(updateExtension)
  }

  return (
    <div className="bg-Neutral-0 rounded-lg p-4 shadow-sm dark:bg-Neutral-800 dark:border dark:border-b-Neutral-0">
      <div className="flex gap-4 items-start mb-10">
        <img src={data.logo} alt="Logo" />
        <div>
            <h2 className="text-[1.25rem] font-bold mb-2 dark:text-Neutral-0">{data.name}</h2>
            <p className="text-Neutral-600 text-[.9375rem] dark:text-neutral-400">{data.description}</p>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <Button handleClick={removeExtension} textSmall>Remove</Button>
        <Toggle onClick={onToggle} checked={data.isActive} color="red" />
      </div>
 
    </div>
  )
}