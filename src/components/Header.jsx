import Logo from '../../public/assets/images/logo.svg'
import LogoDark from '../../public/assets/images/LogoDark.svg'
import IconSun from '../../public/assets/images/icon-sun.svg'
import IconMoon from '../../public/assets/images/icon-moon.svg'
import { useEffect, useState } from 'react'

export const Header = () => {

    const [isDark, setIsDark] = useState(false)

  
    useEffect(() => {
      const getDarkStora = localStorage.getItem('dark')

      if(getDarkStora === 'true') {
        document.documentElement.classList.add('dark')
        setIsDark(true)
      } else {
        document.documentElement.classList.remove('dark')
        setIsDark(false)
      }
    }, [isDark])
    

    const handleClick = () => {
        const isDarkChanged = document.documentElement.classList.toggle('dark')
        
        localStorage.setItem('dark', isDarkChanged)
        setIsDark(isDarkChanged)
    }

    return (
      <div className="bg-Neutral-0 dark:bg-Neutral-800 flex justify-between items-center rounded-2xl h-[66px] px-3 py-2 mb-6">
        <img src={isDark ? LogoDark : Logo} alt="Logo" />
        <button onClick={handleClick} className='bg-Neutral-100 dark:bg-Neutral-600 size-[50px] grid place-content-center rounded-lg cursor-pointer hover:bg-Neutral-200 dark:hover:bg-Neutral-700'>
            <img src={isDark ? IconSun : IconMoon} alt="Icon Button" />
        </button>
    </div>
  )
}