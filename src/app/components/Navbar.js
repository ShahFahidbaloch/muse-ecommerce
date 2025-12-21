"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/app/context/CartContext";
import { usePathname } from "next/navigation";
import Link from "next/link";
import SearchModal from "@/app/components/SearchModal";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    NProgress.configure({ showSpinner: false });
  }, []);

  useEffect(() => {
    NProgress.done();
  }, [pathname]);

  const closeMenu = () => setIsOpen(false);

  const handleLinkClick = () => {
    NProgress.start();
    closeMenu();
  };

  return (
    <>
      <nav className="fixed w-full z-[100] bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
          {/* LEFT: Hamburger + Logo */}
          <div className="flex items-center gap-4 flex-1 md:flex-none">
            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-2xl text-black focus:outline-none z-[110]"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              ) : (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              )}
            </button>

            {/* Logo */}
            <Link
              href="/"
              onClick={handleLinkClick}
              className="text-3xl font-serif font-bold tracking-tight text-black"
            >
              MUSE.
            </Link>
          </div>

          {/* CENTER: Desktop Links */}
          <div className="hidden md:flex flex-1 justify-center gap-10 text-sm font-bold tracking-widest text-black">
            <Link
              href="/"
              onClick={handleLinkClick}
              className="hover:text-gray-500 transition"
            >
              HOME
            </Link>
            <Link
              href="/products"
              onClick={handleLinkClick}
              className="hover:text-gray-500 transition"
            >
              NEW ARRIVALS
            </Link>
            <Link
              href="/about"
              onClick={handleLinkClick}
              className="hover:text-gray-500 transition"
            >
              JOURNAL
            </Link>
            <Link
              href="/contact"
              onClick={handleLinkClick}
              className="hover:text-gray-500 transition"
            >
              CONTACT
            </Link>
          </div>

          {/* RIGHT: Icons */}
          <div className="flex gap-6 items-center md:flex-none">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-black hover:opacity-60 transition"
              aria-label="Search"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                ></path>
              </svg>
            </button>

            {/* Cart */}
            <Link
              href="/cart"
              onClick={handleLinkClick}
              className="text-black relative hover:opacity-60 transition"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                ></path>
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white z-[90] flex flex-col justify-center items-center gap-8 text-2xl font-bold text-black transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link
          href="/"
          onClick={handleLinkClick}
          className="hover:text-gray-500"
        >
          HOME
        </Link>
        <Link
          href="/products"
          onClick={handleLinkClick}
          className="hover:text-gray-500"
        >
          NEW ARRIVALS
        </Link>
        <Link
          href="/about"
          onClick={handleLinkClick}
          className="hover:text-gray-500"
        >
          JOURNAL
        </Link>
        <Link
          href="/contact"
          onClick={handleLinkClick}
          className="hover:text-gray-500"
        >
          CONTACT
        </Link>
        <div className="h-px w-20 bg-gray-300 my-4"></div>
        <Link
          href="/cart"
          onClick={handleLinkClick}
          className="text-base font-normal tracking-widest"
        >
          CART ({cartCount})
        </Link>
        <button
          onClick={() => {
            closeMenu();
            setIsSearchOpen(true);
          }}
          className="text-base font-normal tracking-widest"
        >
          SEARCH
        </button>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
