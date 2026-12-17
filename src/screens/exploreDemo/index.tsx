import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import Header from "../../components/header";
import Footer from "../../components/footer";
import {
  BrandedPromoVideoPlayer,
  DEMO_CAPTIONS,
  DemoVideoSrc,
} from "../../components/brandedVideoPlayer";
import {
  submitDemoAccessEmail,
  type DemoAccessFields,
} from "../../services/contactService";

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.ca",
  "yahoo.co.uk",
  "yahoo.co.in",
  "hotmail.com",
  "hotmail.ca",
  "hotmail.co.uk",
  "outlook.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "aol.com",
  "protonmail.com",
  "proton.me",
  "mail.com",
  "gmx.com",
  "yandex.com",
  "zoho.com",
  "rediffmail.com",
]);

const INDUSTRIES = [
  "Healthcare",
  "Higher Education",
  "Financial Services",
  "Government / Public Sector",
  "Technology",
  "Manufacturing",
  "Retail & Consumer",
  "Professional Services",
  "Energy & Utilities",
  "Non-Profit",
  "Other",
];

const COMPANY_SIZES = [
  "1 – 100",
  "100 – 500",
  "500 – 1,000",
  "1,000 – 5,000",
  "5,000+",
];

const INITIATIVES = [
  "Microsoft 365 + Copilot",
  "ERP Implementation",
  "CRM Rollout",
  "AI & Automation",
  "Cloud Migration",
  "Enterprise Change & Adoption",
  "Other",
];

const DEMO_ACCESS_STORAGE_KEY = "pod360_demo_unlocked_email";

const ExploreDemo = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<DemoAccessFields>({
    fullName: "",
    email: "",
    company: "",
    industry: "",
    companySize: "",
    initiative: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof DemoAccessFields, string>>
  >({});
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return Boolean(sessionStorage.getItem(DEMO_ACCESS_STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const handleFieldChange = (field: keyof DemoAccessFields, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: Partial<Record<keyof DemoAccessFields, string>> = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required";
    }

    const trimmedEmail = formData.email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!trimmedEmail) {
      nextErrors.email = "Business email is required";
    } else if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address";
    } else {
      const domain = trimmedEmail.split("@")[1];
      if (FREE_EMAIL_DOMAINS.has(domain)) {
        nextErrors.email =
          "Please use your business email (e.g. name@company.com)";
      }
    }

    if (!formData.company.trim()) {
      nextErrors.company = "Company name is required";
    }

    if (!formData.industry) {
      nextErrors.industry = "Please select an industry";
    }

    if (!formData.companySize) {
      nextErrors.companySize = "Please select company size";
    }

    if (!formData.initiative) {
      nextErrors.initiative = "Please select an initiative";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload: DemoAccessFields = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      company: formData.company.trim(),
      industry: formData.industry,
      companySize: formData.companySize,
      initiative: formData.initiative,
    };

    try {
      sessionStorage.setItem(DEMO_ACCESS_STORAGE_KEY, payload.email);
    } catch {
      // Ignore storage restrictions in private browsing
    }

    submitDemoAccessEmail(payload).catch(() => {
      // Non-blocking: never prevent the user from watching the demo
    });

    setIsUnlocked(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header />

      {!isUnlocked ? (
        /* Hero Section & Form — Exact Contact Us Layout, Spacing, Borders & Button */
        <section className="relative isolate sm:pt-32 pt-24 pb-20 px-4 z-0 overflow-hidden">
          {/* Modern Custom Background Abstract */}
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none bg-[linear-gradient(53deg,rgba(237,245,253,0.3)_75%,#e4f0fc_100%)]">
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.3] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_110%)]" />

            {/* Subtle Glows matching brand colors */}
            <div
              className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-gradient-to-br from-[var(--primary-color)] via-[#C7E0F8] to-transparent opacity-[0.15] rounded-full blur-[100px] mix-blend-multiply animate-pulse"
              style={{ animationDuration: "8s" }}
            />
            <div
              className="absolute top-[20%] -right-[15%] w-[500px] h-[500px] bg-gradient-to-tl from-[var(--dark-primary-color)] via-[#e4f0fc] to-transparent opacity-[0.1] rounded-full blur-[100px] mix-blend-multiply animate-pulse"
              style={{ animationDuration: "12s", animationDelay: "2s" }}
            />
          </div>

          <div className="max-w-7xl mx-auto lg:px-4 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
              {/* Left Content */}
              <div className="max-w-2xl">
                <h4 className="badge">EXPLORE THE DEMO</h4>
                <h1 className="heading text-left !mx-0">Explore the Demo</h1>
                <p className="text-lg text-[var(--secondary-color)] font-medium mb-10 leading-relaxed max-w-xl">
                  Complete the form to watch our guided platform walkthrough and
                  see how POD-360™ turns digital transformation into measurable
                  business value.
                </p>

                <hr className="mb-10 border-[var(--light-primary-color)]" />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  <div>
                    <h3 className="font-bold text-[var(--dark-primary-color)] mb-2 text-sm uppercase tracking-wide">
                      Benefits Realization
                    </h3>
                    <p className="text-[var(--secondary-color)] text-sm leading-relaxed">
                      Connect strategic objectives and KPIs directly to realized
                      business outcomes.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--dark-primary-color)] mb-2 text-sm uppercase tracking-wide">
                      Adoption Visibility
                    </h3>
                    <p className="text-[var(--secondary-color)] text-sm leading-relaxed">
                      Surface readiness and alignment gaps across leadership,
                      managers, and teams.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--dark-primary-color)] mb-2 text-sm uppercase tracking-wide">
                      POD Insights AI
                    </h3>
                    <p className="text-[var(--secondary-color)] text-sm leading-relaxed">
                      Turn readiness and usage signals into clear, accountable
                      next actions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Form */}
              <div className="bg-white rounded-xl p-8 shadow-[4px_4px_4px_0_rgba(68,140,210,0.1)] border border-[rgba(68,140,210,0.2)] relative">
                <h2 className="text-2xl font-medium text-[var(--dark-primary-color)] mb-2">
                  Watch the POD-360™ Demo
                </h2>
                <p className="text-[var(--secondary-color)] mb-8 text-sm">
                  Enter your details to unlock the guided platform walkthrough
                </p>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Row 1: Full name | Business email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder="Full name"
                        value={formData.fullName}
                        onChange={(e) =>
                          handleFieldChange("fullName", e.target.value)
                        }
                        className={`font-medium text-sm text-[#5D5D5D] w-full p-3 border rounded-lg transition-all outline-none focus-within:shadow-[0_0_1px_rgba(45,93,130,0.5)] ${
                          errors.fullName
                            ? "border-red-500"
                            : "border-[#E8E8E8] focus:border-[var(--primary-color)]"
                        }`}
                      />
                      {errors.fullName && (
                        <span className="text-red-500 text-xs mt-1 block">
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div>
                      <input
                        type="email"
                        autoComplete="email"
                        placeholder="Business email"
                        value={formData.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        className={`font-medium text-sm text-[#5D5D5D] w-full p-3 border rounded-lg transition-all outline-none focus-within:shadow-[0_0_1px_rgba(45,93,130,0.5)] ${
                          errors.email
                            ? "border-red-500"
                            : "border-[#E8E8E8] focus:border-[var(--primary-color)]"
                        }`}
                      />
                      {errors.email && (
                        <span className="text-red-500 text-xs mt-1 block">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Company | Industry */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        autoComplete="organization"
                        placeholder="Company"
                        value={formData.company}
                        onChange={(e) =>
                          handleFieldChange("company", e.target.value)
                        }
                        className={`font-medium text-sm text-[#5D5D5D] w-full p-3 border rounded-lg transition-all outline-none focus-within:shadow-[0_0_1px_rgba(45,93,130,0.5)] ${
                          errors.company
                            ? "border-red-500"
                            : "border-[#E8E8E8] focus:border-[var(--primary-color)]"
                        }`}
                      />
                      {errors.company && (
                        <span className="text-red-500 text-xs mt-1 block">
                          {errors.company}
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <select
                          aria-label="Industry"
                          value={formData.industry}
                          onChange={(e) =>
                            handleFieldChange("industry", e.target.value)
                          }
                          className={`appearance-none font-medium text-sm w-full p-3 pr-9 border rounded-lg bg-white transition-all outline-none focus-within:shadow-[0_0_1px_rgba(45,93,130,0.5)] cursor-pointer ${
                            formData.industry ? "text-[#5D5D5D]" : "text-[#9CA3AF]"
                          } ${
                            errors.industry
                              ? "border-red-500"
                              : "border-[#E8E8E8] focus:border-[var(--primary-color)]"
                          }`}
                        >
                          <option value="">Industry</option>
                          {INDUSTRIES.map((ind) => (
                            <option
                              key={ind}
                              value={ind}
                              className="text-[#5D5D5D]"
                            >
                              {ind}
                            </option>
                          ))}
                        </select>
                        <Icon
                          icon="lucide:chevron-down"
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]"
                        />
                      </div>
                      {errors.industry && (
                        <span className="text-red-500 text-xs mt-1 block">
                          {errors.industry}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Company size | Digital transformation initiative */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="relative">
                        <select
                          aria-label="Company size"
                          value={formData.companySize}
                          onChange={(e) =>
                            handleFieldChange("companySize", e.target.value)
                          }
                          className={`appearance-none font-medium text-sm w-full p-3 pr-9 border rounded-lg bg-white transition-all outline-none focus-within:shadow-[0_0_1px_rgba(45,93,130,0.5)] cursor-pointer ${
                            formData.companySize
                              ? "text-[#5D5D5D]"
                              : "text-[#9CA3AF]"
                          } ${
                            errors.companySize
                              ? "border-red-500"
                              : "border-[#E8E8E8] focus:border-[var(--primary-color)]"
                          }`}
                        >
                          <option value="">Company size</option>
                          {COMPANY_SIZES.map((size) => (
                            <option
                              key={size}
                              value={size}
                              className="text-[#5D5D5D]"
                            >
                              {size}
                            </option>
                          ))}
                        </select>
                        <Icon
                          icon="lucide:chevron-down"
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]"
                        />
                      </div>
                      {errors.companySize && (
                        <span className="text-red-500 text-xs mt-1 block">
                          {errors.companySize}
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <select
                          aria-label="Digital transformation initiative"
                          value={formData.initiative}
                          onChange={(e) =>
                            handleFieldChange("initiative", e.target.value)
                          }
                          className={`appearance-none font-medium text-sm w-full p-3 pr-9 border rounded-lg bg-white transition-all outline-none focus-within:shadow-[0_0_1px_rgba(45,93,130,0.5)] cursor-pointer ${
                            formData.initiative
                              ? "text-[#5D5D5D]"
                              : "text-[#9CA3AF]"
                          } ${
                            errors.initiative
                              ? "border-red-500"
                              : "border-[#E8E8E8] focus:border-[var(--primary-color)]"
                          }`}
                        >
                          <option value="">
                            Digital transformation initiative
                          </option>
                          {INITIATIVES.map((init) => (
                            <option
                              key={init}
                              value={init}
                              className="text-[#5D5D5D]"
                            >
                              {init}
                            </option>
                          ))}
                        </select>
                        <Icon
                          icon="lucide:chevron-down"
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]"
                        />
                      </div>
                      {errors.initiative && (
                        <span className="text-red-500 text-xs mt-1 block">
                          {errors.initiative}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group rounded-full py-2 pl-4 pr-1.5 flex items-center gap-1 font-semibold text-base min-h-12 uppercase transition-all text-white bg-gradient-to-r from-[var(--dark-primary-color)] to-[var(--primary-color)] hover:opacity-90 w-full justify-center opacity-100 active:scale-95 cursor-pointer"
                  >
                    Watch Demo
                    <Icon
                      icon="mynaui:arrow-right-circle-solid"
                      width="20"
                      height="20"
                      className="transition-transform duration-300 !-rotate-45 group-hover:!rotate-0 rotate-0"
                    />
                  </button>

                  <p className="text-center text-xs text-[var(--secondary-color)] mt-4">
                    By submitting, you agree to our{" "}
                    <Link
                      to="/terms-of-service"
                      className="text-[var(--primary-color)] font-medium hover:underline transition-colors"
                    >
                      Terms of service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy-policy"
                      className="text-[var(--primary-color)] font-medium hover:underline transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* Unlocked Demo Video Section */
        <section className="relative isolate sm:pt-24 pt-16 pb-20 px-4 z-0 overflow-hidden">
            <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none bg-[linear-gradient(53deg,rgba(237,245,253,0.3)_75%,#e4f0fc_100%)]">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.3] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_110%)]" />
              <div
                className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-gradient-to-br from-[var(--primary-color)] via-[#C7E0F8] to-transparent opacity-[0.15] rounded-full blur-[100px] mix-blend-multiply animate-pulse"
                style={{ animationDuration: "8s" }}
              />
            </div>

            <div className="max-w-7xl mx-auto lg:px-4 sm:px-10 text-center">
              <h4 className="badge mx-auto">VIDEO DEMO</h4>
              <h1 className="heading mb-10">See POD-360™ in action</h1>

              {/* Live Liquid-Pastel Rotating Aurora Frame — Matching Hero Promo Video */}
              <div
                className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-[26px] sm:rounded-[34px] lg:py-16 md:py-12 py-6 lg:px-12 md:px-10 px-6 shadow-[0_24px_70px_rgba(26,54,82,0.12)]"
                style={{
                  background:
                    "linear-gradient(135deg, #448cd2 0%, #7cc6fe 48%, #d8ecff 100%)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden bg-[#eef7ff]"
                >
                  <div
                    className="absolute -inset-[55%] opacity-90 will-change-transform"
                    style={{
                      background:
                        "conic-gradient(from 0deg at 50% 50%, #38e8ff 0deg, #60a5fa 65deg, #f3d9ff 140deg, #fbcfe8 195deg, #bef264 265deg, #5eead4 320deg, #38e8ff 360deg)",
                      filter: "blur(56px)",
                      animation: "podDemoSpin 14s linear infinite",
                    }}
                  />
                  <div
                    className="absolute -top-24 -right-16 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full opacity-80 blur-3xl will-change-transform"
                    style={{
                      background:
                        "radial-gradient(circle, #38e8ff 0%, transparent 68%)",
                      animation: "podDemoBlob1 9s ease-in-out infinite alternate",
                    }}
                  />
                  <div
                    className="absolute -top-20 -left-16 w-80 h-80 sm:w-[400px] sm:h-[400px] rounded-full opacity-85 blur-3xl will-change-transform"
                    style={{
                      background:
                        "radial-gradient(circle, #f5d0fe 0%, transparent 70%)",
                      animation:
                        "podDemoBlob2 11s ease-in-out infinite alternate",
                    }}
                  />
                  <div
                    className="absolute -bottom-24 -left-12 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full opacity-80 blur-3xl will-change-transform"
                    style={{
                      background:
                        "radial-gradient(circle, #bef264 0%, transparent 68%)",
                      animation:
                        "podDemoBlob3 12s ease-in-out infinite alternate",
                    }}
                  />
                  <div
                    className="absolute -bottom-20 -right-12 w-72 h-72 sm:w-96 sm:h-96 rounded-full opacity-75 blur-3xl will-change-transform"
                    style={{
                      background:
                        "radial-gradient(circle, #448cd2 0%, transparent 70%)",
                      animation:
                        "podDemoBlob2 13s ease-in-out infinite alternate-reverse",
                    }}
                  />
                </div>

                <style
                  dangerouslySetInnerHTML={{
                    __html: `
                      @keyframes podDemoSpin {
                        from { transform: rotate(0deg) scale(1.1); }
                        to { transform: rotate(360deg) scale(1.1); }
                      }
                      @keyframes podDemoBlob1 {
                        0% { transform: translate3d(0%, 0%, 0) scale(1); }
                        50% { transform: translate3d(-24%, 20%, 0) scale(1.18); }
                        100% { transform: translate3d(-10%, 34%, 0) scale(0.95); }
                      }
                      @keyframes podDemoBlob2 {
                        0% { transform: translate3d(0%, 0%, 0) scale(1.05); }
                        50% { transform: translate3d(28%, 18%, 0) scale(1.22); }
                        100% { transform: translate3d(14%, -12%, 0) scale(0.96); }
                      }
                      @keyframes podDemoBlob3 {
                        0% { transform: translate3d(0%, 0%, 0) scale(1); }
                        50% { transform: translate3d(26%, -22%, 0) scale(1.2); }
                        100% { transform: translate3d(-8%, -14%, 0) scale(1.04); }
                      }
                    `,
                  }}
                />

                <div
                  ref={videoContainerRef}
                  className="relative z-10 isolate [transform:translateZ(0)] w-full aspect-video rounded-[14px] sm:rounded-[18px] overflow-hidden ring-[5px] sm:ring-[7px] ring-white shadow-[0_18px_45px_rgba(26,54,82,0.20)] group flex items-center justify-center"
                >
                  <BrandedPromoVideoPlayer
                    videoRef={videoRef}
                    containerRef={videoContainerRef}
                    src={DemoVideoSrc}
                    captions={DEMO_CAPTIONS}
                    initialMuted={false}
                    videoClassName="object-cover"
                    roundedClass="rounded-[14px] sm:rounded-[18px]"
                    hoverOnlyDesktop
                    endCta={{
                      label: "Book a Free Consultation",
                      onClick: () => navigate("/contact-us"),
                    }}
                  />
                </div>
              </div>
            </div>
          </section>
      )}

      <Footer />
    </>
  );
};

export default ExploreDemo;
