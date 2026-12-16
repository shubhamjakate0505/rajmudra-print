
import React from "react";
import { Link } from "react-router";

const exploreLinks = [
    {
        name: "News",
        path: "/news"
    },
    {
        name: "ID cards",
        path: "/id-cards"
    },
    {
        name: "Competitions",
        path: "/competitions"
    }
];

const businessLinks = [
    {
        name: "About us",
        path: "/#about"
    },
    {
        name: "Advertise",
        path: "/advertise"
    },
    {
        name: "Contact",
        path: "/#contact"
    }
];

export default function Footer() {
    return (
        <footer className="bg-[#14263d] text-[#d4dfed]">

            <div className="max-w-290 mx-auto px-4 sm:px-7">

                {/* Main Footer */}
                <div className="grid grid-cols-2
                    md:grid-cols-[1.2fr_1fr_1fr_1.2fr]
                    gap-[18px] md:gap-[25px]
                    pt-[30px] pb-[22px]">

                    {/* Brand Section */}
                    <div>
                        <Link
                            to="/"
                            className="text-[22px]
                                font-extrabold text-white"
                        >
                            Rajmudra Print
                        </Link>

                        <p className="text-[13px] mt-2">
                            News, services &amp; events.
                        </p>

                        <p
                            lang="mr"
                            className="text-xs text-[#a9bad0] mt-1"
                        >
                            बातम्या, सेवा आणि स्पर्धा.
                        </p>
                    </div>

                    {/* Explore Section */}
                    <div>
                        <h3 className="text-[13px]
                            font-bold text-white mb-2">
                            Explore
                        </h3>

                        {exploreLinks.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="block text-[13px]
                                    my-1.5 hover:text-white
                                    hover:underline"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Business Section */}
                    <div>
                        <h3 className="text-[13px]
                            font-bold text-white mb-2">
                            Business
                        </h3>

                        {businessLinks.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="block text-[13px]
                                    my-1.5 hover:text-white
                                    hover:underline"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Social Media Section */}
                    <div>
                        <h3 className="text-[13px]
                            font-bold text-white mb-2">
                            Follow us
                        </h3>

                        <p className="text-[13px]">
                            Instagram · Facebook · YouTube
                        </p>

                        <p className="text-[11px]
                            text-[#a9bad0] mt-2">
                            Official links pending
                        </p>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="flex items-center justify-between
                    gap-3 border-t border-white/10
                    pt-3 pb-4 text-[11px] text-[#b5c5d9]">

                    <span>
                        © {new Date().getFullYear()} Rajmudra Print
                    </span>

                    <Link
                        to="/admin"
                        className="hover:text-white hover:underline"
                    >
                        Admin
                    </Link>

                </div>
            </div>
        </footer>
    );
}
