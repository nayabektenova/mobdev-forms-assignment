import * as Yup from 'yup';

export interface EmployeeFormValues {
  firstName:  string;
  lastName:   string;
  email:      string;
  phone:      string;
  department: string;
  hireDate:   string;
}

export const EmployeeFormSchema: Yup.Schema<EmployeeFormValues> = Yup.object({
  firstName:  Yup.string().required('First name is required'),
  lastName:   Yup.string().required('Last name is required'),
  email:      Yup.string().email('Invalid email').required('Email is required'),
  phone:      Yup.string()
                   .matches(/^\d{10}$/, 'Phone must be 10 digits')
                   .required('Phone number is required'),
  department: Yup.string().required('Department is required'),
  hireDate:   Yup.string()
                   .required('Hire date is required')
                   .test('is-valid-date', 'Invalid date format', value => {
                     if (!value) return false;
                     const date = new Date(value);
                     return !isNaN(date.getTime());
                   })
                   .test('not-in-future', 'Cannot be in the future', value => {
                     if (!value) return false;
                     const date = new Date(value);
                     return date <= new Date();
                   }),
});
