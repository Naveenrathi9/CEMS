import React, { useState } from "react";

const ValidateOtp: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    console.log("Submitted OTP:", enteredOtp);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">Verify OTP</h1>
        <p className="text-gray-600 mb-6">
          Enter the 4-digit code sent to your number
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex justify-between gap-2 mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength={1}
                className="w-12 h-12 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-xl"
                value={digit}
                onChange={(e) => handleChange(e, index)}
              />
            ))}
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Validate
          </button>
        </form>
        <button className="mt-4 text-blue-600 hover:underline text-sm">
          Resend OTP
        </button>
      </div>
    </div>
  );
};

export default ValidateOtp;
