"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Bar from "./Bar";
import TodayDate from "./Date";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 0 ? setSticky(true) : setSticky(false);
    });
  }, []);
  return (
    <>
      <nav
        className={`fixed w-full left-0 top-0 z-[999] md:px-24 transition-all duration-300 ${
          sticky
            ? "bg-white/90 dark:bg-dark-900/90 w-full fixed md:drop-shadow-md backdrop-blur-sm"
            : "bg-white/90 dark:bg-dark-900/90 w-full fixed backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex-1">
            <Bar />
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
          </div>
        </div>
      </nav>
      <header className="surface-primary transition-colors duration-300">
        <div className="p-8 items-center mt-20 md:mt-12">
          <Link href="/" prefetch={false}>
            <h1
              className=" font-bold
          md:text-4xl text-2xl text-center transition-colors duration-300"
            >
              The{" "}
              <span
                className="underline 
            decoration-6 decoration-orange-400 dark:decoration-maroon-500 transition-colors duration-300"
              >
                News
              </span>{" "}
              App
            </h1>
          </Link>

          <div className="flex flex-col items-center justify-end space-x-2">
            <div className="font-thin text-md mt-2 text-secondary transition-colors duration-300">
              <TodayDate />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
