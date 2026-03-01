"use client";

import Link from "next/link";
import React, { useState } from "react";
import { FiShoppingCart, FiX, FiMenu } from "react-icons/fi";
import CartSideBar from "./CartSideBar";
import { useCart } from "@/contexts/CartContext";

const Header = ({
  brand = "Acme Store",
  brandHref = "/",
  navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/terms", label: "Terms" },
    { href: "/privacy", label: "Privacy" },
    { href: "/contract", label: "Contract" },
  ],
  showCart = true,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const {getTotalItems} = useCart();

  const cartCount = showCart ? getTotalItems() : 0;

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-white/80 w-full border-b border-gray-200 backdrop-blur-sm sticky top-0 z-50 ">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href={brandHref} className="text-xl font-bold text-gray-900">
            {brand}
          </Link>

          {navItems.length > 0 && (
            <nav className="hidden sm:flex gap-6">
              {navItems.map((item) => (
                <Link
                  href={item.href}
                  key={item.href}
                  className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-4">
            {showCart && (
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <FiShoppingCart className="size-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 size-5 rounded-full flex items-center justify-center bg-gray-900 text-white text-xs font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {/* Mobile Menu Button */}
            {navItems.length > 0 && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sm:hidden"
              >
                {mobileMenuOpen ? (
                  <FiX className="size-6" />
                ) : (
                  <FiMenu className="size-6" />
                )}
              </button>
            )}
          </div>
        </div>

        {mobileMenuOpen && navItems.length > 0 && (
          <div className="border-t border-gray-200 bg-white sm:hidden">
            <nav className="flex flex-col gap-4 p-4">
              {navItems.map((item) => (
                <Link href={item.href} key={item.href} onClick={handleNavClick}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {showCart && (
        <CartSideBar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      )}
    </>
  );
};

export default Header;
