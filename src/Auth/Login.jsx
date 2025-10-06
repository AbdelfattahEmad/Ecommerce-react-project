import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../inputs/Input";
import Button from "../inputs/Button.jsx";
import { useForm } from "react-hook-form";
import { t } from "i18next";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = data => {
    console.log("Login Data:", data);
  };

  return (
    <form className="Login_section" onSubmit={handleSubmit(onSubmit)}>
      <h1>اهلا بـك..!</h1>
      <h3>سجل الدخول في موقعنا و اطلب الآن ..</h3>

      <div className="Input_group">
        <Input
          type="email"
          name="email"
          placeholder="البريد الالكتروني"
          {...register("email", { required: "Email is required" })}
        />

        {errors.email &&
          <p className="Error">
            {errors.email.message}
          </p>}
      </div>

      <div className="Input_group">
        <Input
          type="password"
          name="password"
          placeholder="رقم الجوال"
          {...register("password", { required: "Password is required" })}
        />
        {errors.password &&
          <p className="Error">
            {errors.password.message}
          </p>}
      </div>

      <div className="Form_group">
        <Button type="submit" label="تسجيـل الدخـول" className="primary" />
      </div>

      <Link to="register" className="Link_register">
        {" "} ليس لديك حسـاب ؟
      </Link>
    </form>
  );
};

export default Login;
