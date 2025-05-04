import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-netural text-white py-10">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
          {/* Office Address */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Office Address</h3>
            <p className="text-gray-400 flex items-start gap-2">
              <MapPinIcon className="w-5 h-5 text-gray-300 mt-1" />
              2118 Thornridge Cir, Syracuse, Connecticut 35624
            </p>
            <p className="text-gray-400 flex items-start gap-2 mt-2">
              <MapPinIcon className="w-5 h-5 text-gray-300 mt-1" />
              Gharpadharo HQ, Nanda Ki Chowki-Premnagar, Dehradum,
              <br />
              Uttarakhand, India
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Information</h3>
            <Link
              href={"tel:79032669007"}
              className="text-gray-400 flex items-center gap-2"
            >
              <PhoneIcon className="w-5 h-5 text-gray-300" />
              +91 79032669007
            </Link>
            <Link
              href={"mailto:gharpadharo@gmail"}
              className="text-gray-400 flex items-center gap-2 mt-2"
            >
              <EnvelopeIcon className="w-5 h-5 text-gray-300" />
              gharpadharo@gmail.com
            </Link>
          </div>

          {/* Our Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Company</h3>
            <ul className="space-y-2 text-gray-400 flex flex-col">
              <Link
                href={"/properties"}
                className="hover:text-gray-200 cursor-pointer"
              >
                Property For Rent
              </Link>
              <Link
                href={"/about"}
                className="hover:text-gray-200 cursor-pointer"
              >
                About Us
              </Link>
              <Link
                href={"/contact"}
                className="hover:text-gray-200 cursor-pointer"
              >
                Contact Us
              </Link>
              <Link
                href={"/pricing"}
                className="hover:text-gray-200 cursor-pointer"
              >
                Pricing
              </Link>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-3">
              Sign up to receive the latest articles
            </p>
            <input
              type="email"
              placeholder="Your email address"
              className="w-full p-2 text-black rounded-md mb-3"
            />
            <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-md w-full flex justify-center items-center">
              Sign Up →
            </button>
            <div className="flex items-center gap-2 mt-3">
              <input type="checkbox" className="w-4 h-4" />
              <p className="text-gray-400 text-sm">
                I have read and agree to the terms & conditions
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-gray-400">
          <div className="flex items-center space-x-4">
            <span className="font-semibold text-white text-lg">
              GharPadharo
            </span>
            <span className="text-gray-500">Real Estate</span>
          </div>
          <nav className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/properties" className="hover:text-white">
              Property
            </Link>
            <Link href="/about" className="hover:text-white">
              About
            </Link>
            <Link href="blog.gharpadharo.com" className="hover:text-white">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </nav>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link
              href="https://www.instagram.com/ghar_padharo?igsh=OHBuOWNydzVqazFz"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                width={100}
                height={100}
                alt="social"
                src="https://img.icons8.com/ios/50/ffffff/instagram-new.png"
                className="w-6 h-6 cursor-pointer hover:text-white"
              />
            </Link>
            <Link
              href="https://www.facebook.com/share/15obCLp4gg/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                width={100}
                height={100}
                alt="social"
                src="https://img.icons8.com/ios/50/ffffff/facebook-new.png"
                className="w-6 h-6 cursor-pointer hover:text-white"
              />
            </Link>
            <Link
              href="https://www.linkedin.com/company/gharpadharo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                width={100}
                height={100}
                alt="social"
                src="https://img.icons8.com/ios/50/ffffff/linkedin.png"
                className="w-6 h-6 cursor-pointer hover:text-white"
              />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm mt-6">
          © 2025 All rights reserved Zestos ventures Pvt.Ltd. Designed &
          Developed by <span className="text-orange-400">Saurav Paintola </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
