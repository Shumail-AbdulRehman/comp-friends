"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import menuData from "./menuData";

const Header = () => {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [stickyMenu, setStickyMenu] = useState(false);

  const pathUrl = usePathname();

  useEffect(() => {
    const handleStickyMenu = () => {
      setStickyMenu(window.scrollY >= 80);
    };

    window.addEventListener("scroll", handleStickyMenu);
    return () => window.removeEventListener("scroll", handleStickyMenu);
  }, []);

  useEffect(() => {
    setNavigationOpen(false);
  }, [pathUrl]);

  return (
    <header
      className={`fixed left-0 top-0 z-99999 w-full border-b border-white/10 text-white transition duration-300 ${
        stickyMenu ? "bg-[#060b18]/85 shadow-solid-5 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-6 md:px-12">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo/new-logo.webp"
            alt="DEVYARA Technologies logo"
            width={1409}
            height={444}
            priority
            sizes="172px"
            className="h-12 w-auto max-w-[172px] object-contain mix-blend-screen [filter:invert(1)_hue-rotate(180deg)_saturate(1.25)_brightness(1.08)]"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {menuData.map((menuItem) => (
            <Link
              key={menuItem.id}
              href={menuItem.path || "/"}
              className={`relative py-1 font-inter text-sm font-medium transition duration-300 after:absolute after:bottom-[-2px] after:left-0 after:h-[1.5px] after:bg-primary after:transition-all after:duration-300 hover:text-[#e8ecf2] hover:after:w-full ${
                pathUrl === menuItem.path
                  ? "text-[#e8ecf2] after:w-full"
                  : "text-[#7b8ba3] after:w-0"
              }`}
            >
              {menuItem.title}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden items-center justify-center rounded-full bg-primary px-6 py-2.5 font-inter text-sm font-semibold text-white duration-300 ease-in-out hover:bg-primaryho md:inline-flex"
        >
          Contact Us
        </Link>

        <button
          aria-label="hamburger Toggler"
          className="block text-[#e8ecf2] md:hidden"
          onClick={() => setNavigationOpen(!navigationOpen)}
        >
          <span className="relative block h-5.5 w-5.5 cursor-pointer">
            <span className="absolute right-0 block h-full w-full">
              <span
                className={`relative left-0 top-0 my-1 block h-0.5 rounded-sm bg-white delay-0 duration-200 ease-in-out ${
                  !navigationOpen ? "w-full! delay-300" : "w-0"
                }`}
              ></span>
              <span
                className={`relative left-0 top-0 my-1 block h-0.5 rounded-sm bg-white delay-150 duration-200 ease-in-out ${
                  !navigationOpen ? "delay-400 w-full!" : "w-0"
                }`}
              ></span>
              <span
                className={`relative left-0 top-0 my-1 block h-0.5 rounded-sm bg-white delay-200 duration-200 ease-in-out ${
                  !navigationOpen ? "w-full! delay-500" : "w-0"
                }`}
              ></span>
            </span>
            <span className="du-block absolute right-0 h-full w-full rotate-45">
              <span
                className={`absolute left-2.5 top-0 block h-full w-0.5 rounded-sm bg-white delay-300 duration-200 ease-in-out ${
                  !navigationOpen ? "h-0! delay-0" : "h-full"
                }`}
              ></span>
              <span
                className={`delay-400 absolute left-0 top-2.5 block h-0.5 w-full rounded-sm bg-white duration-200 ease-in-out ${
                  !navigationOpen ? "h-0! delay-200" : "h-0.5"
                }`}
              ></span>
            </span>
          </span>
        </button>
      </div>

      <div
        className={`md:hidden ${
          navigationOpen
            ? "block border-t border-white/10 bg-[#060b18]/95 px-6 py-5 shadow-solid-5 backdrop-blur-md"
            : "hidden"
        }`}
      >
        <nav className="flex flex-col gap-1">
          {menuData.map((menuItem) => (
            <Link
              key={menuItem.id}
              href={menuItem.path || "/"}
              className={
                pathUrl === menuItem.path
                  ? "block py-3 font-inter text-sm font-medium text-[#e8ecf2]"
                  : "block py-3 font-inter text-sm font-medium text-[#7b8ba3]"
              }
            >
              {menuItem.title}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="mt-4 flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 font-inter text-sm font-semibold text-white duration-300 ease-in-out hover:bg-primaryho"
        >
          Contact Us
        </Link>
      </div>
    </header>
  );
};

export default Header;
