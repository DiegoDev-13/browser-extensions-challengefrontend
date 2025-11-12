export const Button = ({children, textSmall, handleClick, active}) => {
  return (
    <button onClick={handleClick} className={`border-[0.5px] border-Neutral-300 px-5 py-2 rounded-2xl bg-Neutral-0 hover:bg-Neutral-600 cursor-pointer hover:text-Neutral-0 dark:bg-Neutral-800 dark:text-Neutral-0 dark:hover:bg-Red-500 text-[1.25rem] ${textSmall ? 'text-[16px]' : 'text-[1.25rem]'} ${active ? 'dark:bg-Red-500' : 'dark:bg-Neutral-800'} ${active ? 'bg-Neutral-600 text-neutral-50' : 'bg-Neutral-0'}` }>
        {children}
    </button>
  )
}