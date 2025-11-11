import { Toggle } from 'rsuite';

import 'rsuite/Toggle/styles/index.css';
import { Button } from './Button'

export const Card = ({data}) => {
  return (
    <div className="bg-Neutral-0">
        <img src={data.logo} alt="Logo" />
        <div>
            <h2>{data.name}</h2>
            <p>{data.description}</p>
        </div>
        <Button>Remove</Button>
         <Toggle color="red" />
 
    </div>
  )
}