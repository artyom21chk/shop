import type { FC } from 'react'
import s from './custom-btn.module.scss'

interface ICustomBtnProps {
    icon?: string,
    text: string,
    width: number,
    className?: string,
    disabled?: boolean,
    onClick?: ()=>void
}

const CustomBtn: FC<ICustomBtnProps> = ({icon, text, width, className, disabled, onClick}) => {
  return (
    <button onClick={onClick} disabled={disabled} className={`${s.btn} ${className}`} style={{width}}>
        {
            icon ? <img src={icon} alt="" /> : ''
        }
        <span>{text}</span>
    </button>    
  )
}

export default CustomBtn