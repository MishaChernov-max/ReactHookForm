import { useForm } from "react-hook-form";
import "./App.css";
import { Field } from "./components/Field";
import type { IAuthFormData, IAuthFullFormData } from "./components/auth/types";
import { useState } from "react";
import { Logo } from "./components/Logo/Logo";

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<IAuthFullFormData>({ mode: "onChange" });
  const [isLogin, setIsLogin] = useState(true);
  const onSubmit = (data: IAuthFormData) => console.log(data);
  return (
    <>
      <div className="max-w-2xs m-auto border border-b-gray-700 p-10 rounded-md flex flex-col items-center">
        <Logo />
        <div className="flex gap-1.5 mb-4">
          <button onClick={() => setIsLogin(true)} className="bg-transparent">
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className="bg-transparent mr-1.5"
          >
            Register
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Field
            label="Email"
            registration={register("email", {
              required: true,
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "incorrect email format",
              },
            })}
            error={errors.email?.message}
          />
          <Field
            label="Password"
            registration={register("password", {
              required: true,
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters long",
              },
            })}
            error={errors.password?.message}
          />
          {!isLogin && (
            <Field
              label="Confirm Password"
              registration={register("confirmPassword", {
                required: true,
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              error={errors.confirmPassword?.message}
            />
          )}
          <button type="submit">{isLogin ? "Login" : "Register"}</button>
        </form>
      </div>
    </>
  );
}

export default App;
