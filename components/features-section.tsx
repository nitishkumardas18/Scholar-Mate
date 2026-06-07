"use client";

import { Search, FileCheck, Bell, Shield, Sparkles, Users } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Smart Matching",
    description:
      "Our intelligent algorithm matches your profile with the most relevant scholarships from thousands of options.",
    color: "orange",
  },
  {
    icon: FileCheck,
    title: "Eligibility Check",
    description:
      "Instantly verify your eligibility for various scholarships based on your academic and personal details.",
    color: "teal",
  },
  {
    icon: Bell,
    title: "Deadline Alerts",
    description:
      "Never miss an application deadline with timely notifications and reminders for your matched scholarships.",
    color: "orange",
  },
  {
    icon: Shield,
    title: "Verified Listings",
    description:
      "All scholarships are verified and updated regularly to ensure authentic opportunities for students.",
    color: "teal",
  },
  {
    icon: Sparkles,
    title: "Free Service",
    description:
      "Our platform is completely free for students. No hidden charges or premium subscriptions required.",
    color: "orange",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "Join a community of scholars who share tips, experiences, and guidance for scholarship applications.",
    color: "teal",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent dark:bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-teal-600 dark:text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Features That Make a <span className="text-orange-500">Difference</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            ScholarMate provides comprehensive tools and resources to help you find 
            and secure the best educational funding opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isOrange = feature.color === "orange";
            return (
              <div
                key={index}
                className="group bg-white dark:bg-slate-800 rounded-2xl p-8 border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                    isOrange
                      ? "bg-orange-100 dark:bg-orange-900/30 group-hover:bg-orange-500"
                      : "bg-teal-100 dark:bg-teal-900/30 group-hover:bg-teal-500"
                  } transition-colors duration-300`}
                >
                  <Icon
                    className={`w-7 h-7 ${
                      isOrange
                        ? "text-orange-500 group-hover:text-white"
                        : "text-teal-500 group-hover:text-white"
                    } transition-colors duration-300`}
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
