import { useEffect, useState } from "react";
const Logo = "/static/img/POD-360-xmas.png";
import { Dropdown, initTWE } from "tw-elements";
import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
// import { useNavigate } from "react-router-dom";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { token, user } = useAuth();
  const isSessionActive = !!(token && user);

  useEffect(() => {
    initTWE({ Dropdown });

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobileMenuOpen]);

  const navigate = useNavigate();
  const handleClick = () => {
    if (isSessionActive) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  const navLinkClasses =
    "nav-link-animated uppercase text-[var(--secondary-color)] lg:px-4 font-semibold";

  const ctaButtonClasses =
    "group rounded-full py-2 pl-3.5 pr-1.5 flex items-center gap-1 font-semibold text-sm uppercase transition-all text-white bg-gradient-to-r from-[var(--dark-primary-color)] to-[var(--primary-color)] hover:opacity-90";

  return (
    <>
      {/* Full-viewport subtle blurred backdrop when mobile menu is open */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-[#0f172a]/30 backdrop-blur-[3px] lg:hidden"
        />
      )}

      <nav
        className={`flex-no-wrap sticky top-0 z-50 w-full items-center justify-between py-3 lg:flex-wrap lg:justify-start transition-all duration-300 ${
          isMobileMenuOpen
            ? "bg-white shadow-none border-b-0"
            : scrolled
              ? "bg-white/85 backdrop-blur-md shadow-md border-b"
              : "bg-white/85 backdrop-blur-md shadow-none border-b"
        }`}
      >
        <div className="max-w-screen-2xl mx-auto  xl:px-10 px-4  ">
          <div className="flex w-full lg:flex-nowrap flex-wrap items-center justify-between">
            <a href="/" className="lg:hidden block">
              <img src={Logo} alt="logo" className="h-20 w-auto" />
            </a>

            <button
              className="block border-0 bg-transparent px-2 text-black/50 hover:no-underline hover:shadow-none focus:no-underline focus:shadow-none focus:outline-none focus:ring-0 lg:hidden cursor-pointer"
              type="button"
              aria-controls="navbarSupportedContent1"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              <div className="w-6 h-5 relative flex flex-col justify-center items-start">
                <span
                  className={`absolute h-[2px] w-full bg-black/50 rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "rotate-45" : "-translate-y-2"}`}
                />
                <span
                  className={`absolute h-[2px] w-1/2 bg-black/50 rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`absolute h-[2px] w-full bg-black/50 rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "-rotate-45" : "translate-y-2"}`}
                />
              </div>
            </button>

            <div
              className={`${
                isMobileMenuOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none lg:opacity-100 lg:translate-y-0 lg:pointer-events-auto"
              } absolute top-full left-0 right-0 z-50 bg-white shadow-[0_24px_32px_-12px_rgba(26,54,82,0.22)] rounded-b-2xl px-5 pt-4 pb-6 transition-all duration-200 ease-out lg:static lg:z-auto lg:flex lg:flex-grow lg:basis-auto lg:items-center lg:bg-transparent lg:shadow-none lg:rounded-none lg:p-0`}
              id="navbarSupportedContent1"
            >
              <a
                className="mb-4 me-5 ms-2 mt-3 items-center text-neutral-900 hover:text-neutral-900 focus:text-neutral-900 lg:mb-0 lg:mt-0 lg:flex hidden"
                href="/"
              >
                <img src={Logo} alt="logo" className="h-20 w-auto" />
              </a>

              <ul
                className="list-style-none mx-auto flex flex-col ps-0 lg:flex-row mt-0"
                data-twe-navbar-nav-ref
              >
                <li className="mb-4 lg:mb-0 lg:pe-2" data-twe-nav-item-ref>
                  <a
                    className={navLinkClasses}
                    href="/what-we-offer"
                    data-twe-nav-link-ref
                  >
                    <span className="nav-text-wrapper">
                      <span className="nav-text-main">What We Offer</span>
                      <span className="nav-text-hover" aria-hidden="true">
                        What We Offer
                      </span>
                    </span>
                  </a>
                </li>

                <li className="mb-4 lg:mb-0 lg:pe-2" data-twe-nav-item-ref>
                  <a
                    className={navLinkClasses}
                    href="/our-process"
                    data-twe-nav-link-ref
                  >
                    <span className="nav-text-wrapper">
                      <span className="nav-text-main">our process</span>
                      <span className="nav-text-hover" aria-hidden="true">
                        our process
                      </span>
                    </span>
                  </a>
                </li>

                <li className="mb-4 lg:mb-0 lg:pe-2" data-twe-nav-item-ref>
                  <a
                    className={navLinkClasses}
                    href="/faq"
                    data-twe-nav-link-ref
                  >
                    <span className="nav-text-wrapper">
                      <span className="nav-text-main">Faq</span>
                      <span className="nav-text-hover" aria-hidden="true">
                        Faq
                      </span>
                    </span>
                  </a>
                </li>

                <li className="mb-4 lg:mb-0 lg:pe-2" data-twe-nav-item-ref>
                  <a
                    className={navLinkClasses}
                    href="/pricing"
                    data-twe-nav-link-ref
                  >
                    <span className="nav-text-wrapper">
                      <span className="nav-text-main">Pricing</span>
                      <span className="nav-text-hover" aria-hidden="true">
                        Pricing
                      </span>
                    </span>
                  </a>
                </li>

                <li className="mb-4 lg:mb-0 lg:pe-2" data-twe-nav-item-ref>
                  <a
                    className={navLinkClasses}
                    href="/about-us"
                    data-twe-nav-link-ref
                  >
                    <span className="nav-text-wrapper">
                      <span className="nav-text-main">About us</span>
                      <span className="nav-text-hover" aria-hidden="true">
                        About us
                      </span>
                    </span>
                  </a>
                </li>

                <li className="lg:hidden border-t border-slate-100 pt-4 mt-1">
                  <div className="relative flex flex-col gap-4 items-start">
                    <button
                      type="button"
                      className="font-semibold uppercase transition-all text-[var(--secondary-color)] hover:text-[var(--primary-color)] hover:underline"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleClick();
                      }}
                    >
                      {isSessionActive ? "Access POD-360™" : "Login"}
                    </button>

                    <Link
                      to="/contact-us"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={ctaButtonClasses}
                    >
                      Book a Demo
                      <Icon
                        icon="mynaui:arrow-right-circle-solid"
                        width="20"
                        height="20"
                        className="-rotate-45 group-hover:rotate-0 transition-transform duration-300"
                      />
                    </Link>
                  </div>
                </li>
              </ul>
            </div>

            <div className="relative lg:flex gap-5 hidden items-center">
              <button
                type="button"
                onClick={handleClick}
                className="font-semibold uppercase transition-all text-[var(--secondary-color)] hover:text-[var(--primary-color)] hover:underline"
              >
                {isSessionActive ? "Access POD-360™" : "Login"}
              </button>

              <Link to="/contact-us" className={ctaButtonClasses}>
                Book a Demo
                <Icon
                  icon="mynaui:arrow-right-circle-solid"
                  width="20"
                  height="20"
                  className="-rotate-45 group-hover:rotate-0 transition-transform duration-300"
                />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
