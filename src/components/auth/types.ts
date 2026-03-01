export interface IAuthFormData {
  email: string;
  password: string;
}

export interface IAuthFullFormData extends IAuthFormData {
  email: string;
  password: string;
  confirmPassword: string;
}
