"use client";

import { ArrowRight, Award, BookOpen, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onCheckEligibility: () => void;
}

export function HeroSection({ onCheckEligibility }: HeroSectionProps) {
  return (
    <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium">
              <Award className="w-4 h-4" />
              Trusted by 50,000+ Students
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Unlock Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-teal-500">
                Educational Dreams
              </span>{" "}
              With Scholarships
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              ScholarMate helps you discover and check eligibility for thousands of scholarships 
              across India. From government schemes to private foundations, find the perfect 
              funding opportunity for your education.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                onClick={onCheckEligibility}
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-6 text-lg group shadow-lg hover:shadow-2xl transition-all duration-200 transform hover:scale-105"
              >
                Check Your Eligibility
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-orange-100">
                <div className="grid grid-cols-2 gap-6">
                  <StatCard
                    icon={<Award className="w-8 h-8 text-orange-500" />}
                    value="1,200+"
                    label="Scholarships"
                  />
                  <StatCard
                    icon={<Users className="w-8 h-8 text-teal-500" />}
                    value="50K+"
                    label="Students Helped"
                  />
                  <StatCard
                    icon={<BookOpen className="w-8 h-8 text-orange-500" />}
                    value="500+"
                    label="Institutions"
                  />
                  <StatCard
                    icon={<Award className="w-8 h-8 text-teal-500" />}
                    value="₹100Cr+"
                    label="Disbursed"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-orange-200/50 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-teal-200/50 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="text-center p-4 rounded-xl bg-gradient-to-br from-orange-50 to-teal-50 dark:from-slate-700 dark:to-slate-600">
      <div className="flex justify-center mb-2">{icon}</div>
      <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
      <div className="text-sm text-slate-600 dark:text-slate-200">{label}</div>
    </div>
  );
}
