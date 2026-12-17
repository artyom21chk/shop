import { Link, useNavigate } from "react-router"
import AuthLayout from "../layouts/AuthLayout"
import { Paths } from "../routes/paths"
import { useForm, type SubmitHandler } from "react-hook-form"
import type { IRegister } from "../types"
import CustomInput from "../components/UI/CustomInput"
import { useRegisterMutation } from "../services/user"
import { errorMess } from "../utils/errorMess"
import { useState } from "react"
import CustomBtn from "../components/UI/CustomBtn"

// abd-1930
// abd-1930@mail.ru
// Abdulla123

const Register = () => {
  const registerMutation = useRegisterMutation();
  const navigate = useNavigate()
  const [errorInfo, setErrorInfo] = useState('');
   const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<IRegister>({mode: 'onChange'})

  const onSubmit: SubmitHandler<IRegister> = async (data) => {
    try {
      await registerMutation.mutateAsync(data);
      console.log('Регистрация прошла успешно!')
      setErrorInfo('')
      navigate(Paths.login)
    } catch (error) {
      setErrorInfo(errorMess(error));
    }
  }
  const pass = watch('password')
  // console.log(pass);
  
  return (
    <AuthLayout>
        <div className="enter">
          <h1 className="enter__title">Регистрация</h1>
          <form onSubmit={handleSubmit(onSubmit)} action="" className="enter__form">
            <CustomInput 
              name="Ваше имя"
              type="text"
              placeholder="Имя"
              errors={errors.username}
              register={
                register("username", { 
                    required: "Поле обязательно для заполнения",
                    minLength: {
                      value: 2,
                      message: 'Минимум 2 символа'
                    }
              })}
            />
            <CustomInput 
              name="Ваша почта"
              type="email"
              placeholder="Почта"
              errors={errors.email}
              register={
                register("email", { 
                    required: "Поле обязательно для заполнения",
                    minLength: {
                      value: 6,
                      message: 'Минимум 6 символов'
                    }
              })}
            />
            <CustomInput 
              name="Ваш пароль"
              type="password"
              placeholder="Ваш пароль"
              errors={errors.password}
              register={
                register("password", { 
                    required: "Поле обязательно для заполнения",
                    minLength: {
                      value: 8,
                      message: 'Минимум 8 символов'
                    }
              })}
            />
            <CustomInput 
              name="Повторите пароль"
              type="password"
              placeholder="Повторите пароль"
              errors={errors.password2}
              register={
                register("password2", { 
                    required: "Поле обязательно для заполнения",
                    minLength: {
                      value: 8,
                      message: 'Минимум 8 символов'
                    },
                    validate: (val)=> val == pass || 'Пароли не совпадают'
              })}
            />
            
            <CustomBtn disabled={!isValid} className="enter__btn" width={248} text="Зарегистрироваться"/>
          </form>
          <div className="enter__info">
            <p className="enter__error">{errorInfo}</p>
            <p className="enter__desc">Есть акканут?</p>
            <Link to={Paths.login} className="enter__link">Войти</Link>
          </div>
        </div>
    </AuthLayout>
  )
}

export default Register