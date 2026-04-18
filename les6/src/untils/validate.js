import * as yup from 'yup';
export const schema = yup.object({
  name: yup
    .string()
    .required('Имя обязательно')
    .min(2, 'Имя должно содержать минимум 2 символа'),

  email: yup
    .string()
    .required('Email обязателен')
    .email('Неверный формат email'),

  password: yup
    .string()
    .required('Пароль обязателен')
    .min(6, 'Пароль должен содержать минимум 6 символов'),

  confirmPassword: yup
    .string()
    .required('Подтвердите пароль')
    .oneOf([yup.ref('password'), null], 'Пароли должны совпадать'),

  age: yup
    .number()
    .required('Возраст обязателен')
    .typeError('Возраст должен быть числом')
    .min(18, 'Вам должно быть минимум 18 лет'),

  agreed: yup
    .boolean()
    .oneOf([true], 'Вы должны согласиться с условиями')
    .required('Вы должны согласиться с условиями')
});