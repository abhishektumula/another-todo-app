"use client";
import { signIn } from "next-auth/react";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export const LoginSetup = () => {
  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const user = await signIn("credentials", {
      email: email,
      password: password,
      redirect: false,
    });

    if (user.error) {
      setErr(true);
      return null;
    }

    router.push("/dashboard");
  };
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [err, setErr] = useState<boolean>(false);

  const router = useRouter();
  return (
    <div className="w-full h-screen font-mono flex items-center justify-center flex-col">
      {err && (
        <div className="px-4 py-1 rounded-2xl bg-red-600 mb-4">
          <p className="font-bold text-white">
            Invalid credentials, please try again
          </p>
        </div>
      )}

      <form
        action=""
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center gap-2"
      >
        <input
          type="text"
          placeholder="username@mail.com"
          className="p-2 outline-blue-600 border rounded-md"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <input
          type="password"
          placeholder="password"
          className="p-2 outline-blue-600 border rounded-md"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        <button type="submit" className="bg-blue-700 px-4 py-2 rounded-md mt-2">
          Submit
        </button>
      </form>
    </div>
  );
};
