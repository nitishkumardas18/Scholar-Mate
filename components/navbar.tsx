"use client";

import { GraduationCap, Menu, X, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onGetStarted: () => void;
}

export function Navbar({ onGetStarted }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme, mounted } = useTheme();
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    // Component is now mounted, theme is available
  }, [mounted]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[51] bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-orange-100 dark:border-gray-700">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-teal-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Scholar<span className="text-orange-500">Mate</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground/80 hover:text-orange-500 transition-colors font-medium">
              Home
            </a>
            <a href="#features" className="text-foreground/80 hover:text-orange-500 transition-colors font-medium">
              About
            </a>
            <a href="#eligibility-form" className="text-foreground/80 hover:text-orange-500 transition-colors font-medium">
              Check your eligibility
            </a>
            <a href="#contact" className="text-foreground/80 hover:text-orange-500 transition-colors font-medium">
              Contact
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                title="Toggle theme"
              >
                {mounted && theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-foreground" />
                ) : (
                  <Sun className="w-5 h-5 text-foreground" />
                )}
              </button>
              
              {showThemeMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50">
                  <button
                    onClick={() => {
                      setTheme('light');
                      setShowThemeMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-t-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                      theme === 'light' ? 'bg-orange-50 dark:bg-gray-800 text-orange-600' : 'text-foreground'
                    }`}
                  >
                    Light
                  </button>
                  <button
                    onClick={() => {
                      setTheme('dark');
                      setShowThemeMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                      theme === 'dark' ? 'bg-orange-50 dark:bg-gray-800 text-orange-600' : 'text-foreground'
                    }`}
                  >
                    Dark
                  </button>
                  <button
                    onClick={() => {
                      setTheme('system');
                      setShowThemeMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-b-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                      theme === 'system' ? 'bg-orange-50 dark:bg-gray-800 text-orange-600' : 'text-foreground'
                    }`}
                  >
                    System
                  </button>
                </div>
              )}
            </div>

            <Button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-6"
            >
              Get Started
            </Button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-orange-100">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-foreground/80 hover:text-orange-500 transition-colors font-medium">
                Home
              </a>
              <a href="#features" className="text-foreground/80 hover:text-orange-500 transition-colors font-medium">
                About
              </a>
              <a href="#eligibility-form" className="text-foreground/80 hover:text-orange-500 transition-colors font-medium">
                Check your eligibility
              </a>
              <a href="#contact" className="text-foreground/80 hover:text-orange-500 transition-colors font-medium">
                Contact
              </a>
              
              {/* Mobile Theme Toggle */}
              <div className="border-t border-orange-100 pt-4">
                <p className="text-sm font-semibold text-foreground mb-2">Theme</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setTheme('light');
                      setMobileMenuOpen(false);
                    }}
                    className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                      theme === 'light'
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-foreground'
                    }`}
                  >
                    Light
                  </button>
                  <button
                    onClick={() => {
                      setTheme('dark');
                      setMobileMenuOpen(false);
                    }}
                    className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                      theme === 'dark'
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-foreground'
                    }`}
                  >
                    Dark
                  </button>
                  <button
                    onClick={() => {
                      setTheme('system');
                      setMobileMenuOpen(false);
                    }}
                    className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                      theme === 'system'
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-foreground'
                    }`}
                  >
                    System
                  </button>
                </div>
              </div>
              
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGetStarted();
                }}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold w-full"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
