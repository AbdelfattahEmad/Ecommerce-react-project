import React, { useState, useRef } from "react";
import ottp from "../../public/images/ottp.svg";
import { useForm, Controller } from "react-hook-form";

const OTPPage = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState(null);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/[^0-9]/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    //move to next input
    if (value !== "" && index < 3) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  //usefrom hoook
  const { control, handleSubmit } = useForm({
    defaultValues: {
      otp: ["", "", "", ""] // 4 خانات
    }
  });

  const onSubmit = data => {
    const otpValue = data.otp.join("");
    console.log("OTP:", otpValue);
  };

  const inputsRef = useRef([]);

  const focusNext = index => {
    if (inputsRef.current[index + 1]) {
      inputsRef.current[index + 1].focus();
    }
  };

  return (
    <div className="otp-container">
      <div className="container">
        <div className="row m-auto">
          <div className="col-10">
            <div className="image">
              <img src={ottp} alt="otp" />
              <p className="Otp_advice">
                من فضلك ادخل رمز التحقق المرسل الي رقم الجوال...
              </p>
            </div>
          </div>

          <div className="col-10">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div
                className="input-control"
                style={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "center"
                }}
              >
                {Array.from({ length: 5 }, (_, index) =>
                  <Controller
                    key={index}
                    name={`otp.${index}`}
                    control={control}
                    rules={{ required: true, maxLength: 1, minLength: 1 }}
                    render={({ field }) =>
                      <input
                        {...field}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        ref={el => (inputsRef.current[index] = el)}
                        style={{
                          width: "40px",
                          height: "40px",
                          textAlign: "center",
                          fontSize: "20px"
                        }}
                        onChange={e => {
                          const value = e.target.value.replace(/\D/g, ""); // إزالة أي شيء غير رقم
                          field.onChange(value);

                          if (value && index < 3) {
                            focusNext(index); // تحرك للـ input اللي بعده
                          }
                        }}
                      />}
                  />
                )}
              </div>

              <button type="submit" className="btn primary">
                تحقق
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPPage;
