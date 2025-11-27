import React from "react";

// Import your social icons from assets
import FacebookIcon from "../../assets/facebook 1.png";
import InstagramIcon from "../../assets/instagram 1.png";
import TwitterIcon from "../../assets/twitter 1 (1).png";
import LinkedInIcon from "../../assets/linkedin 1.png";

const Footer: React.FC = () => {
  const aboutLinks = [
    { label: "Lorem", href: "#lorem" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Careers", href: "#careers" },
    { label: "Contact us", href: "#contact" },
  ];

  const socialLinks = [
    { label: "Facebook", href: "#", icon: FacebookIcon },
    { label: "Instagram", href: "#", icon: InstagramIcon },
    { label: "Twitter", href: "#", icon: TwitterIcon },
    { label: "LinkedIn", href: "#", icon: LinkedInIcon },
  ];

  return (
    <footer className="w-full bg-white">
      {/* Main content */}
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-18">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 sm:gap-x-8 md:gap-x-10 lg:gap-x-12">
          {/* Logo Section */}
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#00329B]">
              LOGO
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xs mx-auto sm:mx-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p><br></br>
            <p className="text-gray-500 text-sm sm:text-base">@Lorem</p>
          </div>

          {/* About Us Section */}
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold text-gray-800">
              About us
            </h4>
            <ul className="space-y-0.5">
              {aboutLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-[#1090CB] transition-colors duration-200 text-sm sm:text-base block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us Section */}
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold text-gray-800">
              Contact us
            </h4>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xs mx-auto sm:mx-0">
              Lorem Ipsum is simply dummy text <br />
              of the printing and typesetting <br />
              industry.
            </p>
            <p className="text-gray-600 text-sm sm:text-base font-medium">
              +908 89097 890
            </p>
          </div>

          {/* Social Icons Row */}
          <div className="flex justify-center sm:justify-end space-x-5 items-end">
  {socialLinks.map((social, index) => (
    <a
      key={index}
      href={social.href}
      aria-label={social.label}
      className="transition-transform duration-200 hover:scale-110"
    >
      <div className="bg-white rounded-full flex items-center justify-center shadow-md w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9">
        <img
          src={social.icon}
          alt={social.label}
          className="w-2 h-2 sm:w-3 sm:h-3 md:w-3 md:h-3 lg:w-4 lg:h-4"
        />
      </div>
    </a>
  ))}
</div>


        </div>
      </div>

      {/* Copyright with full-width underline */}
      <div className="bg-white border-gray-300 border-t py-5 text-center text-sm text-gray-500">
        <p className="text-center text-gray-500 text-xs sm:text-sm">
          Copyright © 2021 Lorem All rights reserved
        </p>
      </div>
      <footer id="footer">
  {/* Footer content */}
</footer>
      
      
    </footer>
  );
};

export default Footer;
