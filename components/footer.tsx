"use client";

import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-teal-500 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                Scholar<span className="text-orange-400">Mate</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering students across India to discover and secure educational 
              funding opportunities through smart scholarship matching.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "#" },
                { name: "About", href: "#features" },
                { name: "Check Eligibility", href: "#eligibility-form" },
                { name: "Contact", href: "#contact" }
              ].map(
                (link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Scholarship Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Scholarship Types</h4>
            <ul className="space-y-2">
              {[
                { name: "Merit-Based", url: "https://scholarships.gov.in/" },
                { name: "Need-Based", url: "https://scholarships.gov.in/" },
                { name: "Minority Scholarships", url: "https://scholarships.gov.in/" },
                { name: "SC/ST Welfare", url: "https://scholarships.gov.in/" },
                { name: "Women Empowerment", url: "https://scholarships.gov.in/" },
              ].map((category) => (
                <li key={category.name}>
                  <a
                    href={category.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Government Bodies */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Government Bodies</h4>
            <ul className="space-y-2">
              {[
                { name: "UGC", url: "https://www.ugc.gov.in/" },
                { name: "AICTE", url: "https://www.aicte-india.org/" },
                { name: "Ministry of Tribal Affairs", url: "https://tribal.gov.in/" },
                { name: "Dept. of Higher Education", url: "https://www.education.gov.in/" },
                { name: "DEPWD", url: "https://disabilityaffairs.gov.in/" },
              ].map((body) => (
                <li key={body.name}>
                  <a
                    href={body.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
                  >
                    {body.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-gray-300 text-sm group hover:text-orange-400 transition-colors">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-medium text-gray-200">Email</span>
                  <a href="mailto:support@scholarmate.in" className="text-gray-400 group-hover:text-orange-300">
                    support@scholarmate.in
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-gray-300 text-sm group hover:text-teal-400 transition-colors">
                <Phone className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-medium text-gray-200">Phone</span>
                  <a href="tel:+911800000000" className="text-gray-400 group-hover:text-teal-300">
                    +91 1800-000-0000
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-gray-300 text-sm">
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-medium text-gray-200">Address</span>
                  <span className="text-gray-400 leading-relaxed">
                    Education Hub, Block A<br />
                    New Delhi, India - 110001
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} ScholarMate. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
