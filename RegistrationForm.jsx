import { useState } from 'react';
import './RegistrationForm.scss';

const initialValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Введите имя.';
  if (!values.email.trim()) {
    errors.email = 'Введите email.';
  } else if (!/^[^\s@]{2,}@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Введите корректный email (минимум 2 символа до @ и домен).';
  }
  if (!values.password) {
    errors.password = 'Введите пароль.';
  } else if (values.password.length < 6) {
    errors.password = 'Пароль должен содержать не менее 6 символов.';
  }
  if (!values.confirmPassword) {
    errors.confirmPassword = 'Подтвердите пароль.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Пароли не совпадают.';
  }

  return errors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    if (submitted) setErrors(validate(nextValues));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitted(true);

    if (Object.keys(nextErrors).length === 0) {
      console.log('Данные пользователя:', {
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });
      window.alert('Регистрация успешно отправлена!');
    }
  }

  const fields = [
    { name: 'name', label: 'Имя', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'password', label: 'Пароль', type: 'password', autoComplete: 'new-password' },
    { name: 'confirmPassword', label: 'Подтверждение пароля', type: 'password', autoComplete: 'new-password' },
  ];

  return (
    <main className="registration-page">
      <form className="registration-form" onSubmit={handleSubmit} noValidate>
        <h1>Регистрация</h1>
        <p className="registration-form__intro">Заполните поля, чтобы создать аккаунт.</p>

        {fields.map(({ name, label, type, autoComplete }) => (
          <div className="registration-form__field" key={name}>
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              name={name}
              type={type}
              value={values[name]}
              onChange={handleChange}
              autoComplete={autoComplete}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
            />
            {errors[name] && <span className="registration-form__error" id={`${name}-error`} role="alert">{errors[name]}</span>}
          </div>
        ))}

        <button type="submit">Зарегистрироваться</button>
      </form>
    </main>
  );
}
