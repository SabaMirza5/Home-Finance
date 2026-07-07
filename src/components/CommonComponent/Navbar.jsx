import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
// import logo from "../../assets/fonts/logo.png";
import { FaSearch, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const inputRef = useRef(null);

  const navItems = ["Hypotheek berekenen", "Hypotheekrente", "Hypotheekvormen"];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [searchOpen]);

  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenu(false);
      }
    };

    window.addEventListener("keydown", esc);

    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 w-full z-50"
      >
        <motion.div
          
            animate={{
    backgroundColor: scrolled
      ? "rgba(0, 0, 0, 0.95)"
      : "transparent",        
    backdropFilter: scrolled ? "blur(18px)" : "blur(0px)",
  }}
  transition={{ duration: 0.3, ease: "easeInOut" }}

          className=""
        >
          <div className="w-[90%] mx-auto h-20 2xl:px-5 flex items-center justify-between">
           <div className="flex items-center justify-center 2xl:gap-6 gap-0" >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className=" cursor-pointer"
            >
              <img src="/Logo.png" alt="logo" />
            </motion.div>

            <LayoutGroup>
              <AnimatePresence mode="wait">
                {!searchOpen ? (
                  <motion.nav
                    key="nav"
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{
                      opacity: 0,
                      y: -20,
                    }}
                    className="hidden lg:flex items-center 2xl:gap-6 lg:gap-6 gap-1 md:ml-4 ml-0"
                  >
                    {navItems.map((item) => (
                      <motion.a
                        key={item}
                        href="#"
                        whileHover="hover"
                        className="relative text-white  flex items-center gap-2 font-medium xl:text-sm text-xs capitalize"
                      >
                        {item}

                        <FaChevronDown className="text-[10px]" />

                        <motion.span
                          variants={{
                            hover: {
                              width: "100%",
                            },
                          }}
                          transition={{
                            duration: 0.25,
                          }}
                          className="absolute -bottom-2 left-0 h-[2px] bg-primary w-0"
                        />
                      </motion.a>
                    ))}
                  </motion.nav>
                ) : (
                  <motion.div
                    key="search"
                    layout
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    className="hidden lg:flex items-center w-[620px] rounded-full overflow-hidden border border-white/20 bg-white/10 backdrop-blur-xl"
                  >
                    <FaSearch className="ml-5 text-white/50" />

                    <input
                      ref={inputRef}
                      placeholder="Search anything..."
                      className="w-full bg-transparent px-4 py-4 outline-none text-white placeholder:text-white/40"
                    />

                    <motion.button
                      whileHover={{
                        rotate: 90,
                      }}
                      whileTap={{
                        scale: 0.8,
                      }}
                      onClick={() => setSearchOpen(false)}
                      className="px-6 text-white"
                    >
                      <FaTimes />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </LayoutGroup>
</div>
            <div className="flex items-center xl:gap-6 gap-2 ">
              <div className="hidden lg:flex items-center  xl:gap-6 gap-2">
                {!searchOpen && (
                  <>
                    <motion.a
                      whileHover={{ y: -2 }}
                      href="#"
                      className="text-white text-sm"
                    >
                      Nieuws & Blog
                    </motion.a>

                    <motion.a
                      whileHover={{ y: -2 }}
                      href="#"
                      className="text-white text-sm"
                    >
                      Contact
                    </motion.a>

                    <motion.button
                      whileHover={{
                        scale: 1.15,
                      }}
                      whileTap={{
                        scale: 0.9,
                      }}
                      onClick={() => setSearchOpen(true)}
                      className="text-white"
                    >
                      <FaSearch />
                    </motion.button>

                    <motion.button
                      whileHover={{
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="rounded-full bg-primary px-6 py-3  text-white font-semibold xl:text-base text-sm"
                    >
                      Stel jouw vraag
                    </motion.button>
                  </>
                )}
              </div>

              <div className="flex lg:hidden items-center gap-5">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSearchOpen(true)}
                  className="text-white"
                >
                  <FaSearch size={18} />
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileMenu(true)}
                  className="text-white"
                >
                  <FaBars size={22} />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {(mobileMenu || searchOpen) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              setMobileMenu(false);
              setSearchOpen(false);
            }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -40,
            }}
            transition={{
              duration: 0.35,
            }}
            className="fixed top-0 left-0 w-full p-5 z-[60] lg:hidden"
          >
            <div className="flex items-center rounded-full bg-[#2f2a24] border border-white/20 overflow-hidden">
              <FaSearch className="ml-5 text-white/50" />

              <input
                ref={inputRef}
                placeholder="Search..."
                className="flex-1 bg-transparent  md:p-4 p-2 outline-none text-white placeholder:text-white/50"
              />

              <motion.button
                whileHover={{
                  rotate: 90,
                }}
                whileTap={{
                  scale: 0.85,
                }}
                onClick={() => setSearchOpen(false)}
                className="px-5 text-white"
              >
                <FaTimes />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{
              x: "100%",
            }}
            animate={{
              x: 0,
            }}
            exit={{
              x: "100%",
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 28,
            }}
            className="fixed right-0 top-0 h-screen w-[85%] max-w-sm bg-[#2f2a24] z-[60] shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <img src="/Logo.png" alt="logo" />
              <motion.button
                whileHover={{
                  rotate: 90,
                }}
                whileTap={{
                  scale: 0.85,
                }}
                onClick={() => setMobileMenu(false)}
                className="text-white"
              >
                <FaTimes size={22} />
              </motion.button>
            </div>

            <div className="flex flex-col px-6 pt-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item}
                  initial={{
                    opacity: 0,
                    x: 40,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  className="flex items-center justify-between py-5 border-b border-white/10 text-white"
                >
                  <span>{item}</span>

                  <FaChevronDown className="text-xs text-white/60" />
                </motion.button>
              ))}

              <motion.a
                initial={{
                  opacity: 0,
                  x: 40,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: 0.35,
                }}
                href="#"
                className="py-5 border-b border-white/10 text-white"
              >
                Nieuws & Blog
              </motion.a>

              <motion.a
                initial={{
                  opacity: 0,
                  x: 40,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: 0.45,
                }}
                href="#"
                className="py-5 border-b border-white/10 text-white"
              >
                Contact
              </motion.a>

              <motion.button
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.6,
                }}
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="mt-8 rounded-full bg-primary py-4 text-white font-medium"
              >
                Stel jouw vraag
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
