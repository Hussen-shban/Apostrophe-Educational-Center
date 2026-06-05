"use client"
import { useState } from "react";
import Login from "./auth/Login";
import Signup from "./auth/Signup";

export default function Home() {

  const [currentForm, setCurrentForm] = useState("Signup")
  const [active, setActive] = useState(false)

  const funBlur = () => {
    setActive(true)
    setTimeout(() => {
      setActive(false)
    }, 1000);
  }
  return (
    <div className="bg-gray-600 overflow-hidden  w-screen h-dvh flex items-center justify-center sm:px-5
    
    " >

      {currentForm === "Signup" ?

        (<Signup
          blur={funBlur}
          switchToLogin={() => setCurrentForm("Login")} />)
        :
        (<Login
          switchToSignup={() => setCurrentForm("Signup")}
          blur={funBlur}

        />)

      }

      <div
        className={`fixed inset-0 bg-[#4a8f7142] -z-10
          ${active ? "blurr" : ""}
        `}
      />
    </div>
  );
}
