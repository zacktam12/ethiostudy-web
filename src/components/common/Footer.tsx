import Link from "next/link";
import Logo from "./Logo";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black-600 text-white pt-16 pb-8 relative z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm max-w-xs text-gray-500">
              Empowering career growth through accessible, high-quality, and
              industry-relevant professional education.
            </p>
            <div className="flex gap-4 text-gray-500">
              <Facebook className="h-5 w-5 hover:text-primary cursor-pointer" />
              <Twitter className="h-5 w-5 hover:text-primary cursor-pointer" />
              <Linkedin className="h-5 w-5 hover:text-primary cursor-pointer" />
              <Instagram className="h-5 w-5 hover:text-primary cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Learn</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <Link href="/courses" className="hover:text-primary">
                  Courses & Programs
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Certifications
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Career Paths
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Subscription Plans
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Teach</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/teacher-apply" className="hover:text-primary">
                  Become an Instructor
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Instructor Guidelines
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Impact Stories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  Help Center
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    const event = new KeyboardEvent("keydown", {
                      key: "/",
                      code: "Slash",
                      shiftKey: false,
                    });
                    window.dispatchEvent(event);
                  }}
                  className="hover:text-primary text-left"
                >
                  Keyboard Shortcuts
                </button>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 text-sm text-muted-foreground text-center">
          <p>
            &copy; {new Date().getFullYear()} EthioStudy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
