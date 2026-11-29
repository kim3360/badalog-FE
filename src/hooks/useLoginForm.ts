import { useState } from 'react';

type LoginErrors = { email?: string; password?: string };

function emailError(value: string) {
  if (!value.trim()) {
    return '이메일을 입력해 주세요.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    return '이메일 주소를 다시 확인해 주세요.';
  }
  return undefined;
}

export function useLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});

  const changeEmail = (value: string) => {
    setEmail(value);
    setErrors(current => ({ ...current, email: undefined }));
  };

  const changePassword = (value: string) => {
    setPassword(value);
    setErrors(current => ({ ...current, password: undefined }));
  };

  const validate = () => {
    const nextErrors = {
      email: emailError(email),
      password: password ? undefined : '비밀번호를 입력해 주세요.',
    };
    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      return {
        credentials: null,
        firstInvalidField: nextErrors.email ? 'email' : 'password',
      } as const;
    }

    return {
      credentials: { email: email.trim(), password },
      firstInvalidField: null,
    } as const;
  };

  return {
    email,
    password,
    errors,
    changeEmail,
    changePassword,
    validate,
    blurEmail: () =>
      setErrors(current => ({ ...current, email: emailError(email) })),
    blurPassword: () =>
      setErrors(current => ({
        ...current,
        password: password ? undefined : '비밀번호를 입력해 주세요.',
      })),
  };
}
