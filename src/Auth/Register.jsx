import React from "react";
import Input from "../inputs/Input";
import Button from "../inputs/Button.jsx";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async data => {
    try {
      const response = await fetch("https://your-api-url.com/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error("فشل في إرسال البيانات");
      }

      const result = await response.json();
      console.log("تم الإرسال بنجاح:", result);

      // مسح البيانات بعد الإرسال الناجح
      reset();
    } catch (error) {
      console.error("خطأ أثناء الإرسال:", error);
    }
  };

  return (
    <section className="Register_section">
      <h1>اهلا بـك..!</h1>
      <h3>انشئ حسابك الان وتسوق معنـا..</h3>

      <form className="Register_form" onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          <div className="col-12 col-lg-10 mb-3">
            <div className="Form_group">
              <Input
                type="text"
                id="name"
                name="name"
                placeholder="الاسم الاول"
                {...register("username", { required: "هذا الحقل مطلوب" })}
              />
              {errors.username &&
                <p className="Error">
                  {errors.username.message}
                </p>}
            </div>
          </div>

          <div className="col-12 col-lg-10 mb-3">
            <div className="Form_group">
              <Input
                type="email"
                name="email"
                // value={formData.name}
                // onChange={handleInputChange}
                placeholder=" البريد الالكتروني"
                {...register("email", {
                  required: "الإيميل مطلوب",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "الإيميل غير صالح"
                  }
                })}
              />
              {errors.email &&
                <p className="Error">
                  {errors.email.message}
                </p>}
            </div>
          </div>

          <div className="col-12 col-lg-10 mb-3">
            <div className="Form_group">
              <Input
                type="password"
                name="Password"
                placeholder="كلمه السر"
                {...register("password", {
                  required: "كلمة السر مطلوبة",
                  minLength: {
                    value: 6,
                    message: "كلمة السر يجب أن تكون 6 أحرف على الأقل"
                  }
                })}
              />
              {errors.password &&
                <p className="Error">
                  {errors.password.message}
                </p>}
            </div>
          </div>

          <div className="Form_group">
            <Button label="إنشــاء حسـاب" className="primary" type="submit" />
          </div>

          <Link to="/login" className="Link_register mt-4">
            {" "} لديك حساب بالفعل ؟
          </Link>
        </div>
      </form>
    </section>
  );
};

export default Register;
