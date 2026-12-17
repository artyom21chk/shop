import { useState, type FC } from "react"
import type { FieldError, UseFormRegisterReturn } from "react-hook-form"
import { avatarImg, invisibleIcon, visibleIcon } from "../../utils"

interface ICustomInputProps {
    register: UseFormRegisterReturn, 
    errors: FieldError | undefined
    name: string
    type: string
    placeholder: string
}

const CustomInput: FC<ICustomInputProps> = ({register, errors, name, type, placeholder}) => {
    const [show, setShow] = useState(false);
    return (
        <div className="enter__item">
            <label className={type == 'file' ? 'enter__label' : ''}>
                <span className="enter__text">{name}</span>
                {
                    type != 'file'
                    ?
                    <input
                        type={
                            type == 'password'
                            ?
                                show ? 'text' : 'password'
                            :
                            type
                        }
                        className="enter__input"
                        placeholder={placeholder}
                        {...register}
                    />
                    :
                    <span>
                        <img src={avatarImg} alt="" />
                        <input
                            type={type}
                            className="enter__file"
                            placeholder={placeholder}
                            {...register}
                        />
                    </span>
                }
                {
                    type == 'password' 
                    ?
                        show 
                        ?
                        <img onClick={()=>{setShow(!show)}} src={invisibleIcon} alt="" className="enter__eye" />
                        :
                        <img onClick={()=>{setShow(!show)}} src={visibleIcon} alt="" className="enter__eye" />
                    :
                    ''
                }
            </label>
            <p className="enter__error">
                {errors && errors.message}
            </p>
        </div>
    )
}

export default CustomInput