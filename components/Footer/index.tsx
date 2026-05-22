"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <footer className="border-t border-white/10 bg-[#07101d] text-white">
        <div className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
          {/* <!-- Footer Top --> */}
          <div className="py-20 lg:py-25">
            <div className="grid gap-10 border-b border-white/10 pb-14 md:grid-cols-2 xl:grid-cols-[1.25fr_0.75fr_0.95fr_1.25fr] xl:gap-14">
              <motion.div
                variants={{
                  hidden: {
                    opacity: 0,
                    y: -20,
                  },

                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
                className="animate_top max-w-sm"
              >
                <Link href="/" className="inline-flex items-center">
                  <Image
                    width={1409}
                    height={444}
                    src="/images/logo/new-logo.webp"
                    alt="DEVYARA Technologies logo"
                    sizes="205px"
                    className="h-14 w-auto max-w-[205px] object-contain mix-blend-screen [filter:invert(1)_hue-rotate(180deg)_saturate(1.25)_brightness(1.08)]"
                  />
                </Link>

                <p className="site-copy mb-10 mt-5 max-w-xs leading-relaxed">
                  DEVYARA Technologies helps startups and growing businesses
                  build sharper websites, mobile products, AI automation, brand
                  systems, and custom digital tools.
                </p>

                <p className="mb-1.5 text-sectiontitle uppercase tracking-[5px] text-white/45">
                  contact
                </p>
                <a
                  href="mailto:devyarasolutions@gmail.com"
                  className="site-heading text-itemtitle font-medium leading-tight"
                >
                  devyarasolutions@gmail.com
                </a>
                <div className="mt-3 space-y-1 text-sm text-white/58">
                  <a
                    href="tel:+923041659109"
                    className="block transition hover:text-primary"
                  >
                    +92 304 1659109
                  </a>
                  <a
                    href="tel:+923042840055"
                    className="block transition hover:text-primary"
                  >
                    +92 304 2840055
                  </a>
                </div>
              </motion.div>

              <motion.div
                variants={{
                  hidden: {
                    opacity: 0,
                    y: -20,
                  },

                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.1 }}
                viewport={{ once: true }}
                className="animate_top"
              >
                <h4 className="site-heading mb-7 text-itemtitle2 font-medium">
                  Quick Links
                </h4>

                <ul className="space-y-3">
                  <li>
                    <Link href="/" className="site-link-quiet inline-block">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="site-link-quiet inline-block"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services"
                      className="site-link-quiet inline-block"
                    >
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="site-link-quiet inline-block"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                variants={{
                  hidden: {
                    opacity: 0,
                    y: -20,
                  },

                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.1 }}
                viewport={{ once: true }}
                className="animate_top"
              >
                <h4 className="site-heading mb-7 text-itemtitle2 font-medium">
                  What We Help With
                </h4>

                <ul className="site-copy space-y-3">
                  <li className="leading-relaxed">Web development</li>
                  <li className="leading-relaxed">Mobile applications</li>
                  <li className="leading-relaxed">AI automation</li>
                  <li className="leading-relaxed">Brand and growth support</li>
                </ul>
              </motion.div>

              <motion.div
                variants={{
                  hidden: {
                    opacity: 0,
                    y: -20,
                  },

                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.1 }}
                viewport={{ once: true }}
                className="animate_top max-w-md xl:pl-4"
              >
                <h4 className="site-heading mb-7 text-itemtitle2 font-medium">
                  Why DEVYARA
                </h4>
                <p className="site-copy leading-relaxed">
                  We combine strategy, design, development, automation, and
                  brand thinking so digital work feels connected from first
                  impression to launch.
                </p>
              </motion.div>
            </div>
          </div>
          {/* <!-- Footer Top --> */}

          {/* <!-- Footer Bottom --> */}
          <div className="flex flex-col gap-6 py-7 text-center dark:border-strokedark lg:flex-row lg:items-center lg:justify-between lg:text-left">
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },

                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top"
            >
              <p className="site-copy">
                Remote-first, project-focused, built for modern businesses.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },

                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top"
            >
              <p className="text-sm text-white/52 md:text-base">
                &copy; {new Date().getFullYear()} DEVYARA Technologies. All
                rights reserved
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },

                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top"
            >
              <ul className="flex items-center justify-center gap-5 lg:justify-end">
                <li>
                  <a
                    href="https://www.facebook.com/profile.php?id=61589624903283"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <svg
                      className="fill-[#D1D8E0] transition-all duration-300 hover:fill-primary"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_48_1499)">
                        <path
                          d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z"
                          fill=""
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_48_1499">
                          <rect width="24" height="24" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/devyara.technologies/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <svg
                      className="fill-[#D1D8E0] transition-all duration-300 hover:fill-primary"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_48_1502)">
                        <path
                          d="M12 7.35A4.65 4.65 0 1 0 12 16.65 4.65 4.65 0 0 0 12 7.35Zm0 7.67A3.02 3.02 0 1 1 12 8.98a3.02 3.02 0 0 1 0 6.04Zm5.92-7.86a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0ZM21 8.25c-.04-1.39-.38-2.63-1.4-3.65-1.02-1.02-2.26-1.36-3.65-1.4-1.44-.08-5.74-.08-7.18 0-1.38.04-2.62.38-3.65 1.4-1.02 1.02-1.35 2.26-1.4 3.65-.08 1.44-.08 5.74 0 7.18.05 1.39.38 2.63 1.4 3.65 1.03 1.02 2.27 1.36 3.65 1.4 1.44.08 5.74.08 7.18 0 1.39-.04 2.63-.38 3.65-1.4 1.02-1.02 1.36-2.26 1.4-3.65.08-1.44.08-5.74 0-7.18Zm-1.9 8.72a3.05 3.05 0 0 1-1.72 1.72c-1.19.47-4.02.36-5.38.36s-4.19.1-5.38-.36a3.05 3.05 0 0 1-1.72-1.72c-.47-1.19-.36-4.02-.36-5.38s-.1-4.19.36-5.38A3.05 3.05 0 0 1 6.62 4.5c1.19-.47 4.02-.36 5.38-.36s4.19-.1 5.38.36a3.05 3.05 0 0 1 1.72 1.72c.47 1.19.36 4.02.36 5.38s.11 4.18-.36 5.37Z"
                          fill=""
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_48_1502">
                          <rect width="24" height="24" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/devyara-technologies-37a3ba409/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <svg
                      className="fill-[#D1D8E0] transition-all duration-300 hover:fill-primary"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_48_1505)">
                        <path
                          d="M6.94 5.00002C6.93974 5.53046 6.72877 6.03906 6.35351 6.41394C5.97825 6.78883 5.46944 6.99929 4.939 6.99902C4.40857 6.99876 3.89997 6.78779 3.52508 6.41253C3.1502 6.03727 2.93974 5.52846 2.94 4.99802C2.94027 4.46759 3.15124 3.95899 3.5265 3.5841C3.90176 3.20922 4.41057 2.99876 4.941 2.99902C5.47144 2.99929 5.98004 3.21026 6.35492 3.58552C6.72981 3.96078 6.94027 4.46959 6.94 5.00002ZM7 8.48002H3V21H7V8.48002ZM13.32 8.48002H9.34V21H13.28V14.43C13.28 10.77 18.05 10.43 18.05 14.43V21H22V13.07C22 6.90002 14.94 7.13002 13.28 10.16L13.32 8.48002Z"
                          fill=""
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_48_1505">
                          <rect width="24" height="24" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
          {/* <!-- Footer Bottom --> */}
        </div>
      </footer>
    </>
  );
};

export default Footer;
