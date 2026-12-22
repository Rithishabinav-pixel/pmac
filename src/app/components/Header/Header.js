
"use client";

import React, { useEffect, useState } from "react";
import style from "./Header.module.css";
import Link from "next/link";
import Image from "next/image";
import Button from "../Button";
import Topbar from "../Topbar/Topbar";

const NavLinks = [
  {
    label: "About us",
    link: "/about-us",
  },
  {
    label: "Industries",
    link: "#",
    children: [
      { label: "Industries 1", link: "#" },
      { label: "Industries 2", link: "#" },
      { label: "Industries 3", link: "#" },
      { label: "Industries 4", link: "#" },
    ],
  },
  {
    label: "Capability",
    link: "/capabilities",
  },
  {
    label: "Manufacturing",
    link: "#",
  },
  {
    label: "Sustainability",
    link: "/sustainability",
  },
  {
    label: "Resources",
    link: "#",
    children: [
      { label: "Resources 1", link: "#" },
      { label: "Resources 2", link: "#" },
      { label: "Resources 3", link: "#" },
      { label: "Resources 4", link: "#" },
    ],
  },
  {
    label: "Contact us",
    link: "/contact",
  },
];

export default function Header({ headerStyle }) {
  const [mobile, setMobile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [subMenu, setSubMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const isMobile = window.innerWidth < 1200;
      setMobile(isMobile);

      if (!isMobile) {
        setMobileMenu(false);
        setSubMenu(null);
      }
    };

    const checkScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    checkDevice();
    checkScroll();

    window.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkDevice);

    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkDevice);
    };
  }, []);

  const handleSubmenu = (index) => {
    setSubMenu((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <Topbar />

      <header
        id={style.header}
        className={`${headerStyle && !mobile ? style[headerStyle] : ""} ${
          scrolled ? style.fixed : ""
        }`}
      >
        <div className={`container ${style.container}`}>
          <Link href="/" className={style.logo}>
            <Image
              src="/assets/images/logo.svg"
              width={235}
              height={61}
              alt="logo"
            />
          </Link>

          {mobile && (
            <button
              className={style.mobileMenu_btn}
              onClick={() => setMobileMenu(true)}
              aria-label="Open menu"
            >
              <Image
                src="/assets/images/menu.svg"
                width={24}
                height={24}
                alt=""
              />
            </button>
          )}

          <nav
            className={`${mobile ? style.mobileNav : ""} ${
              mobileMenu ? style.open : ""
            }`}
          >
            {mobile && (
              <button
                className={style.mobileNav_close}
                onClick={() => {
                  setMobileMenu(false);
                  setSubMenu(null);
                }}
                aria-label="Close menu"
              >
                <Image
                  src="/assets/images/close.svg"
                  width={24}
                  height={24}
                  alt=""
                />
              </button>
            )}

            <ul>
              {NavLinks.map((item, index) => (
                <li
                  key={index}
                  className={item.children ? style.hasSubmenu : ""}
                  onMouseEnter={() => {
                    if (!mobile && item.children) {
                      setSubMenu(index);
                    }
                  }}
                  onMouseLeave={() => {
                    if (!mobile) {
                      setSubMenu(null);
                    }
                  }}
                >
                  <div className={style.navItem}>
                    <Link
                      href={item.link}
                      onClick={(e) => {
                        if (item.children) {
                          e.preventDefault();
                          if (mobile) {
                            handleSubmenu(index);
                          }
                        } else if (mobile) {
                          setMobileMenu(false);
                          setSubMenu(null);
                        }
                      }}
                    >
                      {item.label}
                    </Link>

                    {item.children && (
                      <button
                        type="button"
                        className={style.submenuToggle}
                        onClick={() => handleSubmenu(index)}
                        aria-expanded={subMenu === index}
                        aria-label={`Toggle ${item.label} submenu`}
                      >
                        <Image
                          src="/assets/images/arrow-down.svg"
                          width={16}
                          height={16}
                          alt=""
                        />
                      </button>
                    )}
                  </div>

                  {item.children && (
                    <ul
                      className={`${style.submenu} ${
                        subMenu === index ? style.submenuActive : ""
                      }`}
                    >
                      {item.children.map((child, i) => (
                        <li key={i}>
                          <Link
                            href={child.link}
                            onClick={() => {
                              setMobileMenu(false);
                              setSubMenu(null);
                            }}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <Button
              link="#"
              classname={`common_btn ${
                mobile ||
                !headerStyle ||
                (headerStyle === "innerpage_header" && !scrolled)
                  ? "blue_btn"
                  : "white_btn"
              }`}
              text="Enquire Now"
            />
          </nav>
        </div>
      </header>
    </>
  );
}
