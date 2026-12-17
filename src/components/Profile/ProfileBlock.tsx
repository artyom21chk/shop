import { useState, type ChangeEvent } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { Paths } from "../../routes/paths";
import { errorMess } from "../../utils/errorMess";
import CustomInput from "../UI/CustomInput";
import CustomBtn from "../UI/CustomBtn";
import type { IProfile } from "../../types";
import { userPhoto } from "../../utils";
import userStore from "../../store/userStore";
import { useCurrentUser, useProfileAvatarMutation, useProfileInfoMutation } from "../../services/user";

const ProfileBlock = () => {
  const { user } = userStore();
  const navigate = useNavigate();
  const [errorInfo, setErrorInfo] = useState("");
  const [image, setImage] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<IProfile>({ mode: "onChange" });

  console.log(user);
  const profileInfo = useProfileInfoMutation();
  const profileAvatar = useProfileAvatarMutation();
  const currentUser = useCurrentUser();
  const onSubmit: SubmitHandler<IProfile> = async (data) => {
    try {
      const { username, password, email, avatar } = data;
      console.log(avatar);
      if (user) {
        await profileInfo.mutateAsync({
          username,
          password,
          email,
          id: user?.id,
        });
      }
      if (user && avatar.length) {
        const file = avatar[0];
        const formAvatar = new FormData;
        formAvatar.append('avatar', file)
        await profileAvatar.mutateAsync({
            id: user.id,
            avatar: formAvatar
        })
      }
      await useCurrentUser.refetch()
      console.log("Изменение прошло успешно!");
      setErrorInfo("");
    //   navigate(Paths.login);
    } catch (error) {
      setErrorInfo(errorMess(error));
    }
  };
  const pass = watch("password");
  // console.log(pass);
  const addAvatar = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = () => {
        const str = typeof reader.result == "string" ? reader.result : "";
        setImage(str);
      };
    }
  };
  return (
    <div className="enter">
      <h1 className="enter__title">Редактировать профиль</h1>
      {user && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          action=""
          className="enter__form"
        >
          <CustomInput
            name="Ваше имя"
            type="text"
            placeholder="Имя"
            errors={errors.username}
            register={register("username", {
              required: "Поле обязательно для заполнения",
              minLength: {
                value: 2,
                message: "Минимум 2 символа",
              },
              value: user.username,
            })}
          />
          <CustomInput
            name="Ваша почта"
            type="email"
            placeholder="Почта"
            errors={errors.email}
            register={register("email", {
              required: "Поле обязательно для заполнения",
              minLength: {
                value: 6,
                message: "Минимум 6 символов",
              },
              value: user.email,
            })}
          />
          <CustomInput
            name="Ваш пароль"
            type="password"
            placeholder="Ваш пароль"
            errors={errors.password}
            register={register("password", {
              required: "Поле обязательно для заполнения",
              minLength: {
                value: 8,
                message: "Минимум 8 символов",
              },
            })}
          />
          <CustomInput
            name="Повторите пароль"
            type="password"
            placeholder="Повторите пароль"
            errors={errors.password2}
            register={register("password2", {
              required: "Поле обязательно для заполнения",
              minLength: {
                value: 8,
                message: "Минимум 8 символов",
              },
              validate: (val) => val == pass || "Пароли не совпадают",
            })}
          />
          <CustomInput
            name="Изменить фото профиля"
            type="file"
            placeholder="фото"
            errors={errors.avatar}
            register={register("avatar", {
              onChange: addAvatar,
            })}
          />
          {image ? (
            <img src={image} alt="" className="enter__img" />
          ) : (
            <img
              src={
                user.avatar
                  ? import.meta.env.VITE_IMG_URL + user.avatar
                  : userPhoto
              }
              alt=""
              className="enter__img"
            />
          )}
          <CustomBtn
            disabled={!isValid}
            className="enter__btn"
            width={248}
            text="Изменить"
          />
        </form>
      )}
      <div className="enter__info">
        <p className="enter__error">{errorInfo}</p>
        <p className="enter__desc">
          Перейти к{" "}
          <Link to={Paths.menu} className="enter__link">
            Меню
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ProfileBlock;
