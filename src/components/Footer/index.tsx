import { useTheme } from "@/context/ThemeContext";
import { MapPinIcon } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  const {theme} = useTheme()
  const date = new Date();
  const year = date.getFullYear();

  const sections = [
    {
      title: "Useful Links",
      links: [
        { name: "Home", to: "/" },
        { name: "About", to: "/about-us" },
        { name: "Contact", to: "contact-us" },
        // { name: "Blogs", to: "/blogs" },
        { name: "Case Studies", to: "/case-study" }
      ],
    },
    {
      title: "Services",
      links: [
        { name: "Mobile Development", to: "/services/mobile-development" },
        { name: "Software Development", to: "/services/software-development" },
        { name: "Web Services", to: "/services/web-services" },
        // { name: "Digital Marketing", to: "/services/digital-marketing" },
        { name: "Software Testing", to: "/services/software-testing" },
        { name: "Web Hosting", to: "/services/web-hosting" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "Privacy Policy", to: "/privacy" },
        { name: "Terms and Conditions", to: "/tnc" },
        { name: "Disclaimer", to: "/disclaimer" },
      ],
    },
  ];

  return (
    <>
      <footer className="text-gray-800 pt-36 px-4 pb-4 bg-gradient-to-t from-blue-100 via-white to-white dark:bg-gradient-to-t dark:from-blue-900 dark:to-black  ">
        <div className="mx-auto px-4 container overflow-hidden flex flex-col lg:flex-row justify-between">
          <div className="block mr-4 ">
            <img
              src={`${theme === 'light' ? '/webMainLogo.png' : '/webwisewhitelogo.png' }`}
              alt="logo"
              width={150}
              className="mb-4"
              loading="lazy"
            />
            <h4 className="pt-4 pb-2 text-gray-700 dark:text-white text-left w-64">
              Office No. 1923, Etherea, Alphathum <br /> Sector 90, Noida, Uttar Pradesh <br />{" "}
              201305
            </h4>
            <p className="text-gray-700 dark:text-white text-left w-64">info@webwisestudio.in</p>
            <p className="text-gray-700 dark:text-white text-left w-64 pb-4">+91 7683021914</p>
            <Link
              to="https://maps.app.goo.gl/ppAbDe2nwLH6d4CQ7"
              target="_blank"
              className="flex items-center text-left gap-2 text-primary hover:underline mt-2"
            >
              <MapPinIcon className="w-4 h-4 text-blue-700 dark:text-blue-500" />
              View on Map
            </Link>
          </div>
          <div className="w-2/3 block sm:flex mt-6 lg:mt-0">
            {sections.map((section, index) => (
              <ul
                key={index}
                className="text-black dark:text-gray-100 list-none p-0 flex flex-col text-left w-full mb-8 sm:mb-0"
              >
                <li className="inline-block py-2 px-3 uppercase font-bold tracking-wide">
                  {section.title}
                </li>
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      to={link.to}
                      className="inline-block py-2 px-3 hover:text-blue-800 dark:hover:text-blue-400 no-underline transition-all transition-400 hover:translate-x-2 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
            <div className="text-black dark:text-gray-100 flex flex-col w-full">
              <div className="inline-block py-2 px-3 text-black dark:text-gray-100 uppercase font-bold tracking-wide text-left">
                Follow Us
              </div>
              <div className="flex pl-4 justify-start mt-2">
                {/* <Link
                  className="flex items-center text-black dark:text-gray-100 hover:text-[#106aff] dark:hover:text-[#106aff] mr-6 no-underline transition-all transition-400 hover:translate-y-[-4px]"
                  to="https://www.facebook.com/mayawebtech2"
                  target="_blank"
                >
                  <FaFacebook fontSize={25} />
                </Link> */}
                <Link
                  className="flex items-center text-black dark:text-gray-100 hover:text-[#0a66c2] dark:hover:text-[#0a66c2] mr-6 no-underline transition-all transition-400 hover:translate-y-[-4px]"
                  to="https://www.linkedin.com/company/webwise-studio-pvt-ltd/"
                  target="_blank"
                >
                  <FaLinkedin fontSize={25} />
                </Link>
                <Link
                  className="flex items-center text-black dark:text-gray-100 hover:text-rose-600 dark:hover:text-rose-600 no-underline transition-all transition-400 hover:translate-y-[-4px]"
                  to="https://www.instagram.com/webwisestudio_?igsh=YXV2cWtha2Frbjl2"
                  target="_blank"
                >
                  <FaInstagram fontSize={25} />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className=" mt-4 pt-6 text-gray-600 border-t border-gray-800 dark:text-gray-200 dark:border-gray-200 text-center">
          © {year} Webwise Studio Pvt. Ltd. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
