"use client";

import Link from "next/link";
import { Instagram, Mail, MapPin } from "lucide-react";

interface FooterProps {
  email: string;
  company: string;
  location: string;
  instagram: string;
}

export default function Footer({
  email,
  company,
  location,
  instagram,
}: FooterProps) {
  return (
    <footer id="reserve" className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tight">
              ISO<span className="text-gray-500">MEET</span>
            </Link>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Instantly connect, collaborate, and work with verified talents — all
              in one seamless space.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#why" className="hover:text-white transition-colors">
                  Why choose ISO
                </a>
              </li>
              <li>
                <a href="#who" className="hover:text-white transition-colors">
                  Who is it for
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="hover:text-white transition-colors"
                >
                  Features
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-white transition-colors"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{location}</span>
              </li>
              {instagram && (
                <li className="flex items-center gap-2">
                  <Instagram size={16} />
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @iso.meet
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {company}. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Built with ISO Meet</p>
        </div>
      </div>
    </footer>
  );
}
