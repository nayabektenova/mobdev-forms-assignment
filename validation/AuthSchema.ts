import * as Yup from 'yup';

export interface SignInValues {
  email:    string;
  password: string;
}

export interface SignUpValues {
  firstName: string;
  lastName:  string;
  email:     string;
  password:  string;
  confirm:   string;
}

export const SignInSchema: Yup.Schema<SignInValues> = Yup.object({
  email:    Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
});

export const SignUpSchema: Yup.Schema<SignUpValues> = Yup.object({
  firstName: Yup.string().required('First name is required'),
  lastName:  Yup.string().required('Last name is required'),
  email:     Yup.string().email('Invalid email').required('Email is required'),
  password:  Yup.string().min(6, 'Min 6 characters').required('Password is required'),
  confirm:   Yup.string()
                 .oneOf([Yup.ref('password')], 'Passwords must match')
                 .required('Please confirm your password'),
});
