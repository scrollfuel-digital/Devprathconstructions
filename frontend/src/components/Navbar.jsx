import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/logo/logo.png";
import { Link, useLocation } from "react-router-dom";
import CTAButton from "./common/CTAButton";
import { NAV_LINKS } from "../constants/navigationData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownId, setMobileDropdownId] = useState(null);
  const { pathname } = useLocation();

  const isLinkActive = (path) => {
    if (path === "/") return pathname === "/";
    // Normalize both sides to compare without trailing slash
    const norm = (p) => p.replace(/\/+$/, "");
    if (norm(path) === "/about-us") {
      return ["/about-us", "/about-us/", "/aboutus"].includes(pathname);
    }
    if (norm(path) === "/projects" || norm(path) === "/project") {
      return (
        ["/projects", "/projects/", "/project", "/project/",
          "/completed-projects", "/completed-project"].includes(pathname) ||
        pathname.startsWith("/project/")
      );
    }
    return norm(pathname) === norm(path);
  };

  return (
    <header className="fixed top-0 left-0 z-[9999] w-full border-b border-gold/20 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 sm:h-18 w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="Devprath Constructions LLP"
            className="h-18 sm:h-20 lg:h-22 w-auto object-contain shrink-0 -my-2 sm:-my-3"
          />
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {NAV_LINKS.map((item) => (
              <NavItem
                key={item.id}
                item={item}
                isActive={isLinkActive(item.path)}
              />
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <CTAButton
            to="/contact"
            label="ENQUIRE"
          />
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="p-2 text-text-dark lg:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <span className="material-symbols-outlined text-3xl">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-gold/20 bg-cream px-5 py-6 lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((item) =>
              item.children ? (
                <div key={item.id} className="border-b border-text-dark/10">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileDropdownId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className={`flex w-full items-center justify-between py-4 font-body text-xs uppercase tracking-[0.2em] transition-colors ${
                      isLinkActive(item.path)
                        ? "font-semibold text-gold"
                        : "text-text-dark hover:text-gold"
                    }`}
                    aria-expanded={mobileDropdownId === item.id}
                  >
                    <span>{item.title}</span>
                    <ChevronIcon open={mobileDropdownId === item.id} />
                  </button>

                  {mobileDropdownId === item.id && (
                    <div className="flex flex-col pb-3 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.id}
                          to={child.path}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileDropdownId(null);
                          }}
                          className={`py-2.5 font-body text-xs uppercase tracking-[0.18em] transition-colors ${
                            pathname === child.path
                              ? "font-semibold text-gold"
                              : "text-text-dark/85 hover:text-gold"
                          }`}
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`border-b border-text-dark/10 py-4 font-body text-xs uppercase tracking-[0.2em] transition-colors ${
                    isLinkActive(item.path)
                      ? "font-semibold text-gold"
                      : "text-text-dark hover:text-gold"
                  }`}
                >
                  {item.title}
                </Link>
              )
            )}

            <CTAButton
              to="/contact"
              label="ENQUIRE →"
              className="mt-5 w-full"
            />
          </nav>
        </div>
      )}
    </header>
  );
}

function NavItem({ item, isActive }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const itemRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (e) => {
      if (itemRef.current && !itemRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  const linkClasses = `relative inline-flex items-center gap-1 pb-1 font-body text-xs font-medium uppercase tracking-[0.2em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-gold after:content-[''] after:transition-all after:duration-300 ${
    isActive || dropdownOpen
      ? "font-semibold text-gold after:w-full"
      : "text-text-dark hover:text-gold after:w-0 hover:after:w-full"
  }`;

  if (item.children) {
    return (
      <li
        ref={itemRef}
        className="relative"
        onMouseEnter={() => setDropdownOpen(true)}
        onMouseLeave={() => setDropdownOpen(false)}
      >
        <button
          type="button"
          onClick={() => setDropdownOpen((open) => !open)}
          className={`${linkClasses} cursor-pointer`}
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
        >
          <span>{item.title}</span>
          <ChevronIcon open={dropdownOpen} />
        </button>

        {dropdownOpen && (
          <div className="absolute left-0 top-full pt-3">
            <div className="min-w-[230px] border border-gold/20 bg-cream/95 py-1.5 shadow-lg backdrop-blur-md">
              {item.children.map((child) => (
                <Link
                  key={child.id}
                  to={child.path}
                  onClick={() => setDropdownOpen(false)}
                  className={`block whitespace-nowrap px-4 py-2.5 font-body text-xs uppercase tracking-[0.18em] transition-colors ${
                    pathname === child.path
                      ? "bg-gold/10 font-semibold text-gold"
                      : "font-medium text-text-dark hover:bg-gold/10 hover:text-gold"
                  }`}
                >
                  {child.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </li>
    );
  }

  return (
    <li>
      <Link to={item.path} className={linkClasses}>
        {item.title}
      </Link>
    </li>
  );
}

function ChevronIcon({ open }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 7.5l5 5 5-5" />
    </svg>
  );
}
