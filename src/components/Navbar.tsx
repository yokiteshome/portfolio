import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/hooks/useTheme";
import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Tech Stack" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const { theme } = useTheme();
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let current = "about";
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            current = section.id;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const baseBgClass = theme === "dark" ? "bg-[#071824]" : "bg-[#f1f5f9]";
  const positionClass = isSticky ? "fixed top-0 left-0 z-50" : "absolute top-0 left-0 z-20";
  const bgClass = isSticky ? `${baseBgClass}/95 shadow-md backdrop-blur-md` : "bg-transparent";

  return (
    <nav className={`${positionClass} w-full ${bgClass} border-primary/20 flex items-center justify-between px-4 md:px-8 py-4 md:py-6 transition-all duration-300`}>
      <div className="flex items-center gap-3">
        <span className="text-xl md:text-2xl font-bold text-primary tracking-tight">
          Yordanos Teshome
        </span>
        <span className="hidden md:inline px-2 text-primary text-xs">
          4th-Year Software Engineering Student
        </span>
      </div>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-6">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="relative text-primary hover:text-secondary transition-colors font-medium px-2 py-1"
          >
            {section.label}
            <span
              className={`absolute left-0 right-0 -bottom-1 h-1 rounded-full transition-all duration-300 ${activeSection === section.id
                ? "bg-primary w-full"
                : "bg-transparent w-0"
                }`}
            />
          </a>
        ))}
        <ThemeToggle />
      </div>

      {/* Mobile: theme toggle + hamburger */}
      <div className="md:hidden flex items-center gap-2">
        <ThemeToggle />
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((s) => !s)}
          className="p-2 rounded-md hover:bg-neutral-100/10 transition"
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="md:hidden absolute top-full right-4 mt-2 w-[88%] sm:w-56 bg-background/90 backdrop-blur-md rounded-lg shadow-lg p-4 border border-primary/10 z-50">
          <nav className="flex flex-col gap-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setMenuOpen(false)}
                className={`block text-primary hover:text-secondary transition-colors font-medium px-2 py-2 rounded ${activeSection === section.id ? "bg-primary/5" : ""
                  }`}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
