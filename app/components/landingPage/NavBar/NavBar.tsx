"use client";

import React, { useState, useEffect } from "react";
import { oregano } from "../../../localFonts/oregano/oregano";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Button from "../../ui/button/Button";
import { motion, AnimatePresence } from "framer-motion";
import { navData } from "./utils/navData";
import { useTheme } from "next-themes";
import { useGetCurrentUserQuery } from "@/app/redux/features/user/user.api";
import { useSelector } from "react-redux";
import { selectCartCount } from "@/app/redux/features/cart/cartSlice";
import {
  MdOutlineKeyboardArrowDown,
  MdOutlineKeyboardArrowUp,
} from "react-icons/md";
import ProfileDropdown from "./ProfileDown";
import Avatar from "@/app/components/ui/Avatar";

interface NavBarProps {
  className?: string;
  isExplore?: boolean;
  isProfile?: boolean;
}

interface MobileNavProps {
  openHamburger: boolean;
  setOpenHamburger: (value: boolean) => void;
  pathname: string;
  router: ReturnType<typeof useRouter>;
  signedInProfile: {
    username: string;
    profileImage: string;
    email: string;
    avatarSeed?: string;
  } | null;
}

interface ProfileSectionProps {
  signedInProfile: {
    username: string;
    profileImage: string;
    email: string;
    avatarSeed?: string;
  } | null;
  dropdownOpen: boolean;
  setDropdownOpen: (value: boolean) => void;
  router: ReturnType<typeof useRouter>;
}

// Cart icon + live count badge, links to the cart page.
const CartButton: React.FC<{ className?: string }> = ({ className = "" }) => {
  const count = useSelector(selectCartCount);
  return (
    <Link
      href="/cart"
      aria-label={count > 0 ? `Cart, ${count} items` : "Cart"}
      className={`relative p-2 rounded-full hover:bg-white/10 transition-colors ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 7.5h11l-1 10.5a2 2 0 0 1-2 1.8H9.5a2 2 0 0 1-2-1.8L6.5 7.5Z"
          stroke="white"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9.3 7.5a2.7 2.7 0 0 1 5.4 0"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-burgundy-600 text-white text-[10px] font-bold flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
};

// Mobile Navigation Component
const MobileNav: React.FC<MobileNavProps> = ({
  openHamburger,
  setOpenHamburger,
  pathname,
  router,
  signedInProfile,
}) => {
  // Lock body scroll while the drawer is open (standard drawer behaviour).
  useEffect(() => {
    document.body.style.overflow = openHamburger ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openHamburger]);

  const closeMenu = () => setOpenHamburger(false);

  // Navigate + always close the drawer. Needed because pushing to /?view=...
  // from "/" only changes the query string, not the pathname, so the
  // route-change effect that closes the menu never fires.
  const go = (href: string) => {
    closeMenu();
    router.push(href);
  };

  const handleLogout = async () => {
    // httpOnly cookies can only be cleared by the server.
    try {
      await fetch(
        `${(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:4000/").replace(/\/$/, "")}/auth/logout`,
        { method: "POST", credentials: "include" },
      );
    } catch {
      /* ignore network error, still route out */
    }
    closeMenu();
    router.push("/");
  };

  return (
    <nav className="block lg:hidden font-lexend">
      <div
        className="flex backdrop-blur-md bg-opacity-50 justify-between items-center py-4  dark:bg-grayDark text-white mb-[50px] sticky top-0 z-[200]"
        style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 1rem)" }}
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Logo"
          title="Logo"
          onClick={(e) => {
            e.preventDefault();
            router.push("/");
          }}
          style={oregano.style}
          className="text-3xl bg-gradient-to-r from-transparent to-white text-transparent bg-clip-text"
        >
          MeStyle
        </motion.button>
        <div className="flex items-center gap-1">
          <CartButton
            className={openHamburger ? "pointer-events-none opacity-0" : ""}
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpenHamburger(true)}
            className={`z-[250] p-2 rounded-full hover:bg-white/10 transition-opacity ${
              openHamburger ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          aria-label="Open menu"
          aria-hidden={openHamburger}
        >
          {
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="29"
              height="23"
              viewBox="0 0 29 23"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300"
            >
              <path
                d="M1 1.12891H28"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M1 11.5H28"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M1 21.873H28"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          }
          </motion.button>
        </div>
      </div>
      <AnimatePresence>
        {openHamburger && (
          <>
            {/* Backdrop scrim — tap anywhere outside the drawer to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[290] bg-black/60 lg:hidden"
              aria-hidden="true"
            />

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 20 }}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed top-0 left-0 z-[300] h-screen w-10/12 max-w-sm overflow-y-auto backdrop-blur-md bg-opacity-95 bg-grayDark text-white lg:hidden"
            >
              <div className="relative flex min-h-full flex-col">
                {/* Close button — always visible inside the drawer */}
                <button
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="absolute right-4 z-10 p-2 rounded-full hover:bg-white/10 transition-colors"
                  style={{ top: "calc(env(safe-area-inset-top, 0px) + 1rem)" }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 6L18 18M18 6L6 18"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <ul className="flex flex-1 flex-col items-center justify-center space-y-6 text-sm font-bold uppercase">
                  {navData.map(({ href, id, text }) => (
                    <motion.li
                      key={id}
                      whileHover={{ scale: 1.1 }}
                      className={`${
                        pathname === href
                          ? "text-white border-b border-b-white"
                          : ""
                      }`}
                    >
                      <Link href={href} onClick={closeMenu}>
                        {text}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <div
                  className="mx-auto w-full space-y-4 px-4 pb-8 text-sm text-bold"
                  style={{
                    paddingBottom:
                      "calc(env(safe-area-inset-bottom, 0px) + 2rem)",
                  }}
                >
                  {signedInProfile ? (
                    <>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          variant="primary"
                          onClick={() => go("/dashboard")}
                          className="w-full"
                        >
                          Go to dashboard
                        </Button>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          variant="secondary"
                          onClick={handleLogout}
                          className="w-full"
                        >
                          Log out
                        </Button>
                      </motion.div>
                    </>
                  ) : (
                    <>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          variant="secondary"
                          onClick={() => go("/?view=signin")}
                          className="w-full"
                        >
                          Login
                        </Button>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          variant="primary"
                          onClick={() => go("/?view=signup")}
                          className="w-full"
                        >
                          Get Started
                        </Button>
                      </motion.div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Profile Component
const ProfileSection: React.FC<ProfileSectionProps> = ({
  signedInProfile,
  dropdownOpen,
  setDropdownOpen,
  router,
}) => {
  return (
    <div
      className="relative flex items-center cursor-pointer border-2 border-zinc-600 px-2 py-1 rounded-full hover:bg-zinc-800 transition-all duration-300"
      onMouseEnter={() => setDropdownOpen(true)}
      onMouseLeave={() => setDropdownOpen(false)}
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => router.push("/profile")}
        aria-label="Go to profile"
        className="overflow-hidden rounded-full"
      >
        <Avatar
          seed={
            signedInProfile?.avatarSeed ||
            signedInProfile?.username ||
            signedInProfile?.email
          }
          name={signedInProfile?.username}
          size={34}
          className="border border-zinc-600 transition-transform duration-300 hover:scale-110"
        />
      </motion.button>
      <motion.div
        animate={{ rotate: dropdownOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {dropdownOpen ? (
          <MdOutlineKeyboardArrowUp
            className="ml-2 text-gray-500"
            size={18}
            aria-hidden="true"
          />
        ) : (
          <MdOutlineKeyboardArrowDown
            className="ml-2 text-gray-500"
            size={18}
            aria-hidden="true"
          />
        )}
      </motion.div>
      <AnimatePresence>
        {dropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            <ProfileDropdown
              username={signedInProfile?.username || ""}
              profileImage={signedInProfile?.profileImage || ""}
              email={signedInProfile?.email || ""}
              onLogout={async () => {
                // httpOnly cookies can only be cleared by the server.
                try {
                  await fetch(
                    `${(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:4000/").replace(/\/$/, "")}/auth/logout`,
                    { method: "POST", credentials: "include" },
                  );
                } catch {
                  /* ignore network error, still route out */
                }
                router.push("/");
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function NavBar({ className, isExplore, isProfile }: NavBarProps): JSX.Element {
  const { theme } = useTheme();
  const [openHamburger, setOpenHamburger] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const { data: signedInProfile } = useGetCurrentUserQuery({});

  // Close mobile menu when route changes
  useEffect(() => {
    setOpenHamburger(false);
  }, [pathname]);

  return (
    <>
      <MobileNav
        openHamburger={openHamburger}
        setOpenHamburger={setOpenHamburger}
        pathname={pathname}
        router={router}
        signedInProfile={signedInProfile}
      />

      <nav
        className={`hidden ${
          theme !== "dark" ? "bg-transparent" : ""
        } sticky backdrop-blur-md bg-opacity-50 top-0 z-[150] mx-auto py-6 lg:flex items-center justify-between bg-grayDark mb-[50px] ${className}`}
        style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 1.5rem)" }}
      >
        <motion.p
          whileHover={{ scale: 1.05 }}
          style={oregano.style}
          className={`text-4xl ${
            theme !== "dark" ? "to-black" : "to-white"
          } bg-gradient-to-r from-transparent to-white text-transparent bg-clip-text pl-5 cursor-pointer`}
          onClick={() => router.push("/")}
        >
          MeStyle
        </motion.p>

        {/* Search lives in the page body (dashboard/explore own a functional
            StyleSearch), so the nav no longer renders its own search field. */}

        {!isExplore && !isProfile && (
          <ul className="flex space-x-8 text-white">
            {navData.map(({ href, id, text }) => (
              <motion.li
                key={id}
                whileHover={{ scale: 1.1 }}
                className={`relative ${
                  pathname === href
                    ? "text-secondary-100 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white after:transform after:scale-x-100 after:transition-transform after:duration-300"
                    : "after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white after:transform after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
                }`}
              >
                <Link href={href}>{text}</Link>
              </motion.li>
            ))}
          </ul>
        )}

        {!isProfile && (
          <div className="flex items-center justify-center space-x-6 text-sm text-bold">
            <CartButton />
            {signedInProfile ? (
              <>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="primary"
                    onClick={() => router.push("/dashboard")}
                  >
                    Go to dashboard
                  </Button>
                </motion.div>
                <ProfileSection
                  signedInProfile={signedInProfile}
                  dropdownOpen={dropdownOpen}
                  setDropdownOpen={setDropdownOpen}
                  router={router}
                />
              </>
            ) : (
              <>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="secondary"
                    onClick={() => router.push("/?view=signin")}
                  >
                    Login
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="primary"
                    onClick={() => router.push("/?view=signup")}
                  >
                    Get Started
                  </Button>
                </motion.div>
              </>
            )}
          </div>
        )}

        {isProfile && (
          <div className="flex justify-end items-center px-5 gap-4">
            <CartButton />
            <ProfileSection
              signedInProfile={signedInProfile}
              dropdownOpen={dropdownOpen}
              setDropdownOpen={setDropdownOpen}
              router={router}
            />
          </div>
        )}
      </nav>
    </>
  );
}

export default NavBar;
