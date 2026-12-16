
import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";

const navLinks = [
    {
        name: "Home",
        marathi: "मुख्यपृष्ठ",
        path: "/"
    },
    {
        name: "News",
        marathi: "बातम्या",
        path: "/news"
    },
    {
        name: "ID Cards",
        marathi: "ओळखपत्रे",
        path: "/id-cards"
    },
    {
        name: "Competitions",
        marathi: "स्पर्धा",
        path: "/competitions"
    }
];

export default function Navbar() {

    const [language, setLanguage] = useState("both");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-[#dfe6ee]">

            {/* Main Navbar */}
            <div className="max-w-290 mx-auto px-4 sm:px-7 min-h-17.5 flex items-center justify-between gap-4">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-2.5 shrink-0"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <span className="w-10 h-10 rounded-[9px] bg-[#841d26] text-white flex items-center justify-center text-[19px] font-bold">
                        र
                    </span>

                    <div>
                        <h2 className="text-[22px] font-extrabold text-[#841d26] tracking-tight">
                            राजमुद्रा प्रिंट
                        </h2>

                        <p className="text-[10px] font-medium tracking-[1.5px] text-[#516176]">
                            RAJMUDRA PRINT
                        </p>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">

                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/"}
                            className={({ isActive }) =>
                                `flex flex-col items-center font-medium transition-colors
                                ${
                                    isActive
                                        ? "text-teal-700"
                                        : "text-slate-800 hover:text-teal-700"
                                }`
                            }
                        >
                            {language !== "mr" && (
                                <span>{link.name}</span>
                            )}

                            {language !== "en" && (
                                <span className={
                                    language === "both"
                                        ? "text-xs text-slate-500"
                                        : "text-base"
                                }>
                                    {link.marathi}
                                </span>
                            )}
                        </NavLink>
                    ))}

                </nav>

                {/* Desktop Language Selector */}
                <div className="hidden lg:flex items-center">
                    <select
                        value={language}
                        onChange={(e) =>
                            setLanguage(e.target.value)
                        }
                        aria-label="Select language"
                        className="border border-[#dfe6ee] rounded-lg px-3 py-2 text-sm text-slate-700 bg-white cursor-pointer"
                    >
                        <option value="both">EN + मराठी</option>
                        <option value="en">English</option>
                        <option value="mr">मराठी</option>
                    </select>
                </div>

                {/* Hamburger Button */}
                <button
                    type="button"
                    onClick={() =>
                        setIsMenuOpen(prev => !prev)
                    }
                    className="lg:hidden text-slate-800 p-2 cursor-pointer"
                    aria-label={
                        isMenuOpen ? "Close menu" : "Open menu"
                    }
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                >
                    {isMenuOpen
                        ? <X size={26} />
                        : <Menu size={26} />
                    }
                </button>

            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <nav
                    id="mobile-menu"
                    className="lg:hidden border-t border-[#dfe6ee] px-5 py-4"
                >

                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/"}
                            onClick={() => setIsMenuOpen(false)}
                            className={({ isActive }) =>
                                `flex flex-col px-4 py-3 mb-1 rounded-lg transition-colors
                                ${
                                    isActive
                                        ? "bg-teal-50 text-teal-700"
                                        : "text-slate-800 hover:bg-slate-50"
                                }`
                            }
                        >

                            {language !== "mr" && (
                                <span>{link.name}</span>
                            )}

                            {language !== "en" && (
                                <span className={
                                    language === "both"
                                        ? "text-xs text-slate-500"
                                        : "text-base"
                                }>
                                    {link.marathi}
                                </span>
                            )}

                        </NavLink>
                    ))}

                    {/* Mobile Language Selector */}
                    <select
                        value={language}
                        onChange={(e) =>
                            setLanguage(e.target.value)
                        }
                        aria-label="Select language"
                        className="w-full mt-3 border border-[#dfe6ee] rounded-lg px-3 py-2 bg-white"
                    >
                        <option value="both">English + मराठी</option>
                        <option value="en">English</option>
                        <option value="mr">मराठी</option>
                    </select>

                </nav>
            )}

        </header>
    );
}
