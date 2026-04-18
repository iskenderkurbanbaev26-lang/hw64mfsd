import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const schema = yup.object().shape({
  name: yup
    .string()
    .required("Имя обязательно")
    .min(2, "Минимум 2 символа"),

  email: yup
    .string()
    .required("Email обязателен")
    .email("Неверный формат email"),

  password: yup
    .string()
    .required("Пароль обязателен")
    .min(6, "Минимум 6 символов"),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Пароли не совпадают")
    .required("Подтвердите пароль"),

  age: yup
    .number()
    .typeError("Возраст должен быть числом")
    .required("Возраст обязателен")
    .min(18, "Только 18+"),

  terms: yup
    .boolean()
    .oneOf([true], "Необходимо согласие"),
});

const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Регистрация успешна 🚀");
  };

  const onError = () => {
    toast.error("Исправь ошибки в форме ❌");
  };

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit(onSubmit, onError)} >

        <input placeholder="Имя" {...register("name")} />
        <p>{errors.name?.message}</p>

        <input placeholder="Email" {...register("email")} />
        <p>{errors.email?.message}</p>

        <input type="password" placeholder="Пароль" {...register("password")} />
        <p>{errors.password?.message}</p>


        <input type="password" placeholder="Подтвердите пароль"
          {...register("confirmPassword")} />
        <p>{errors.confirmPassword?.message}</p>
        <input placeholder="Возраст" {...register("age")} />
        <p>{errors.age?.message}</p>
        <label>
          <input type="checkbox" {...register("terms")} />
          Согласен с условиями
        </label>
        <p>{errors.terms?.message}</p>
        <button type="submit">Зарегистрироваться</button>
      </form>
      <ToastContainer />
    </div>
  );
};
export default RegistrationForm;       