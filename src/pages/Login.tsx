import { Link, useNavigate } from "react-router";
import AuthLayout from "../layouts/AuthLayout"
import { Paths } from "../routes/paths";
import CustomInput from "../components/UI/CustomInput";
import { errorMess } from "../utils/errorMess";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useState } from "react";
import type { ILogin } from "../types";
import { useLoginMutation } from "../services/user";
import CustomBtn from "../components/UI/CustomBtn";

// abd-1930
// abd-1930@mail.ru
// Abdulla123

const Login = () => {
   const loginMutation = useLoginMutation();
  const navigate = useNavigate()
  const [errorInfo, setErrorInfo] = useState('');
   const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ILogin>({mode: 'onChange'})

  const onSubmit: SubmitHandler<ILogin> = async (data) => {
    try {
      await loginMutation.mutateAsync(data);
      console.log('Авторизация прошла успешно!')
      setErrorInfo('')
      navigate(Paths.menu)
    } catch (error) {
      console.dir(error);
      setErrorInfo(errorMess(error));
    }
  }
  
  return (
    <AuthLayout>
        <div className="enter">
          <h1 className="enter__title">Вход</h1>
          <form onSubmit={handleSubmit(onSubmit)} action="" className="enter__form">
            <CustomInput 
              name="Ваш логин"
              type="text"
              placeholder="Логин"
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
              name="Ваш пароль"
              type="password"
              placeholder="Пароль"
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
                        
            <CustomBtn disabled={!isValid} className="enter__btn" width={248} text="Вход"/>
          </form>
          <div className="enter__info">
            <p className="enter__error">{errorInfo}</p>
            <p className="enter__desc">Нет акканута? </p>
            <Link to={Paths.register} className="enter__link">Зарегистрироваться</Link>
          </div>
        </div>
    </AuthLayout>
  )
}

export default Login