import Logo from '../assets/images/logo.svg'
import LogoDark from '../assets/images/LogoDark.svg'
import IconSun from '../assets/images/icon-sun.svg'
import IconMoon from '../assets/images/icon-moon.svg'
import { useState } from 'react'

export const Header = () => {

    const [isDark, setIsDark] = useState(false)

    const handleClick = () => {
        const isDarkChanged = document.documentElement.classList.toggle('dark')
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