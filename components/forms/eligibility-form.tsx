"use client";

import { useState, useCallback, useEffect, forwardRef } from "react";
import { evaluateEligibility, StudentProfile, Scholarship } from "@/lib/matching-engine";
import { supabase } from "@/lib/supabase";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  User,
  GraduationCap,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const CATEGORIES = ["General", "OBC", "SC", "ST", "EWS", "Other"];
const RELIGIONS = ["Hindu", "Muslim", "Christian", "Sikh", "Buddhist", "Jain", "Other"];
const GENDERS = ["Male", "Female", "Other"];
const MARITAL_STATUSES = ["Married", "Unmarried"];
const PARENT_PROFESSIONS = [
  "Government Employee", "Private Employee", "Self-Employed", "Business",
  "Farmer", "Daily Wage Worker", "Unemployed", "Retired", "Other"
];
const STUDY_MODES = ["Regular", "Distance", "Online", "Part-Time"];
const SCHOLARSHIP_CATEGORIES = [
  "Merit-Based", "Need-Based", "Minority", "Disability", "Sports",
  "Women Empowerment", "SC/ST Welfare", "Research", "Other"
];
const APPLICATION_TYPES = ["Scholarship", "Incentive"];

interface FormData {
  // Personal
  fullName: string;
  email: string;
  phoneNumber: string;
  gender: string;
  genderOther: string;
  dateOfBirth: string;
  maritalStatus: string;
  parentProfession: string;
  parentProfessionOther: string;
  religion: string;
  religionOther: string;
  domicileState: string;
  category: string;
  categoryOther: string;
  applicationType: string;
  // Academic
  instituteName: string;
  courseName: string;
  modeOfStudy: string;
  previousClassPercentage: string;
  previousCourseYear: string;
  previousBoardUniversity: string;
  class12Percentage: string;
  class12Board: string;
  class10Percentage: string;
  // Financial
  annualFamilyIncome: string;
  isDisabled: string;
  hosteler: string;
  parentsNotAlive: string;
  scholarshipCategory: string;
  // Security
  captchaInput: string;
}

interface FormErrors {
  [key: string]: string;
}

const initialFormData: FormData = {
  fullName: "",
  email: "",
  phoneNumber: "",
  gender: "",
  genderOther: "",
  dateOfBirth: "",
  maritalStatus: "",
  parentProfession: "",
  parentProfessionOther: "",
  religion: "",
  religionOther: "",
  domicileState: "",
  category: "",
  categoryOther: "",
  applicationType: "",
  instituteName: "",
  courseName: "",
  modeOfStudy: "",
  previousClassPercentage: "",
  previousCourseYear: "",
  previousBoardUniversity: "",
  class12Percentage: "",
  class12Board: "",
  class10Percentage: "",
  annualFamilyIncome: "",
  isDisabled: "",
  hosteler: "",
  parentsNotAlive: "",
  scholarshipCategory: "",
  captchaInput: "",
};

const STEPS = [
  { id: 1, title: "Personal Details", icon: User },
  { id: 2, title: "Academic Information", icon: GraduationCap },
  { id: 3, title: "Financial Details", icon: Wallet },
  { id: 4, title: "Security Verification", icon: ShieldCheck },
];

function generateCaptcha(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let captcha = "";
  for (let i = 0; i < 6; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
}

export const EligibilityForm = forwardRef<HTMLDivElement>((_, ref) => {
  // All state hooks at the top
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [captchaCode, setCaptchaCode] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [evaluationResults, setEvaluationResults] = useState<{
    eligible: any[];
    checkDetails: any[];
    notEligible: any[];
  }>({ eligible: [], checkDetails: [], notEligible: [] });
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    setCaptchaCode(generateCaptcha());
  }, []);


  // Regular helper and handler functions
  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setFormData((prev) => ({ ...prev, captchaInput: "" }));
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleInputChange = useCallback(
    (field: keyof FormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setTouchedFields((prev) => new Set(prev).add(field));
      if (errors[field]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }
    },
    [errors]
  );

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const validatePercentage = (value: string): boolean => {
    const num = parseFloat(value);
    return !isNaN(num) && num >= 0 && num <= 100;
  };

  const validateYear = (value: string): boolean => {
    const num = parseInt(value);
    const currentYear = new Date().getFullYear();
    return !isNaN(num) && num >= 1990 && num <= currentYear;
  };

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};

    if (step === 1) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full Name is required";
      } else if (formData.fullName.trim().length < 3) {
        newErrors.fullName = "Full Name must be at least 3 characters";
      }

      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!validateEmail(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }

      if (!formData.phoneNumber.trim()) {
        newErrors.phoneNumber = "Phone Number is required";
      } else if (!validatePhone(formData.phoneNumber)) {
        newErrors.phoneNumber = "Please enter a valid 10-digit mobile number";
      }

      if (!formData.gender) {
        newErrors.gender = "Gender is required";
      } else if (formData.gender === "Other" && !formData.genderOther.trim()) {
        newErrors.genderOther = "Please specify your gender";
      }

      if (!formData.dateOfBirth) {
        newErrors.dateOfBirth = "Date of Birth is required";
      }

      if (!formData.maritalStatus) {
        newErrors.maritalStatus = "Marital Status is required";
      }

      if (!formData.parentProfession) {
        newErrors.parentProfession = "Parent Profession is required";
      } else if (formData.parentProfession === "Other" && !formData.parentProfessionOther.trim()) {
        newErrors.parentProfessionOther = "Please specify your profession";
      }

      if (!formData.religion) {
        newErrors.religion = "Religion is required";
      } else if (formData.religion === "Other" && !formData.religionOther.trim()) {
        newErrors.religionOther = "Please specify your religion";
      }

      if (!formData.domicileState) {
        newErrors.domicileState = "Domicile State/UT is required";
      }

      if (!formData.category) {
        newErrors.category = "Community is required";
      } else if (formData.category === "Other" && !formData.categoryOther.trim()) {
        newErrors.categoryOther = "Please specify your community";
      }

      if (!formData.applicationType) {
        newErrors.applicationType = "Application Type is required";
      }
    }

    if (step === 2) {
      if (!formData.instituteName.trim()) {
        newErrors.instituteName = "Institute Name is required";
      }

      if (!formData.courseName.trim()) {
        newErrors.courseName = "Course Name is required";
      }

      if (!formData.modeOfStudy) {
        newErrors.modeOfStudy = "Mode of Study is required";
      }

      if (!formData.previousClassPercentage.trim()) {
        newErrors.previousClassPercentage = "Previous Class Percentage is required";
      } else if (!validatePercentage(formData.previousClassPercentage)) {
        newErrors.previousClassPercentage = "Please enter a valid percentage (0-100)";
      }

      if (!formData.previousCourseYear.trim()) {
        newErrors.previousCourseYear = "Previous Course Year is required";
      } else if (!validateYear(formData.previousCourseYear)) {
        newErrors.previousCourseYear = "Please enter a valid year";
      }

      if (!formData.previousBoardUniversity.trim()) {
        newErrors.previousBoardUniversity = "Previous Board/University is required";
      }

      if (!formData.class12Percentage.trim()) {
        newErrors.class12Percentage = "12th Class Percentage is required";
      } else if (!validatePercentage(formData.class12Percentage)) {
        newErrors.class12Percentage = "Please enter a valid percentage (0-100)";
      }

      if (!formData.class12Board.trim()) {
        newErrors.class12Board = "12th Board is required";
      }

      if (!formData.class10Percentage.trim()) {
        newErrors.class10Percentage = "10th Class Percentage is required";
      } else if (!validatePercentage(formData.class10Percentage)) {
        newErrors.class10Percentage = "Please enter a valid percentage (0-100)";
      }
    }

    if (step === 3) {
      if (!formData.annualFamilyIncome.trim()) {
        newErrors.annualFamilyIncome = "Annual Family Income is required";
      } else if (isNaN(parseFloat(formData.annualFamilyIncome)) || parseFloat(formData.annualFamilyIncome) < 0) {
        newErrors.annualFamilyIncome = "Please enter a valid income amount";
      }

      if (!formData.isDisabled) {
        newErrors.isDisabled = "Please select disability status";
      }

      if (!formData.hosteler) {
        newErrors.hosteler = "Please select hosteler status";
      }

      if (!formData.parentsNotAlive) {
        newErrors.parentsNotAlive = "Please select parent status";
      }

      if (!formData.scholarshipCategory) {
        newErrors.scholarshipCategory = "Scholarship Category is required";
      }
    }

    if (step === 4) {
      if (!formData.captchaInput.trim()) {
        newErrors.captchaInput = "Captcha is required";
      } else if (formData.captchaInput !== captchaCode) {
        newErrors.captchaInput = "Captcha does not match. Please try again.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (validateStep(currentStep)) {
      setIsFetching(true);
      const profile: StudentProfile = {
        state: formData.domicileState,
        category: formData.category,
        gender: formData.gender,
        income: parseFloat(formData.annualFamilyIncome) || 0,
        course: formData.courseName,
        year: formData.previousCourseYear,
        marks10: parseFloat(formData.class10Percentage) || 0,
        marks12: parseFloat(formData.class12Percentage) || 0,
        isMinority: ["Muslim", "Christian", "Sikh", "Buddhist", "Jain", "Other"].includes(formData.religion),
        isDisabled: formData.isDisabled === "Yes",
      };

      const { data, error } = await supabase.from('scholarships').select('*');
      
      if (error) {
        console.error("Error fetching scholarships:", error);
        // Fallback to empty array if error occurs
        setEvaluationResults(evaluateEligibility(profile, []));
      } else {
        const results = evaluateEligibility(profile, data as Scholarship[]);
        setEvaluationResults(results);
      }
      
      setIsFetching(false);
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div ref={ref} className="py-16 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100">
                Your <span className="text-orange-500">Scholarship Matches</span>
              </h1>
            </div>
            <p className="text-lg text-slate-600 dark:text-slate-100 max-w-2xl mx-auto mb-8">
              Based on your profile, we found {evaluationResults.eligible.length + evaluationResults.checkDetails.length} potential scholarships. Click "Apply Now" to proceed on the respective portal.
            </p>
            <div className="bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 rounded-lg px-6 py-4 inline-block">
              <p className="text-sm text-blue-800 dark:text-slate-100">
                <span className="font-semibold">Student Name:</span> {formData.fullName} | 
                <span className="font-semibold ml-3">Application Type:</span> {formData.applicationType}
              </p>
            </div>
          </div>



          {/* Scholarship Cards Grid */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <CheckCircle2 className="text-green-500" /> Eligible ({evaluationResults.eligible.length})
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {evaluationResults.eligible.map((res: any, idx) => (
                <div
                  key={`eligible-${idx}`}
                  className="group relative bg-white dark:bg-slate-800 border-2 border-green-200 dark:border-green-800 rounded-xl shadow-md overflow-hidden"
                >
                  <div className="p-8">
                    <div className="text-xs font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider mb-2">
                      {res.scholarship.provider}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3 leading-tight pr-4">
                      {res.scholarship.scholarship_name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-100 mb-6 line-clamp-2">
                      {res.scholarship.benefits || "See official website for benefit details."}
                    </p>
                    <a href={res.scholarship.official_apply_link} target="_blank" rel="noopener noreferrer" className="inline-block w-full">
                      <button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-all">
                        Apply Now →
                      </button>
                    </a>
                  </div>
                </div>
              ))}
              {evaluationResults.eligible.length === 0 && (
                <div className="col-span-full p-8 text-center bg-slate-50 dark:bg-slate-800 rounded-xl border border-dashed border-slate-300">
                  <p className="text-slate-500">No scholarships found in this category.</p>
                </div>
              )}
            </div>

            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <AlertCircle className="text-yellow-500" /> Check Details ({evaluationResults.checkDetails.length})
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {evaluationResults.checkDetails.map((res: any, idx) => (
                <div
                  key={`check-${idx}`}
                  className="group relative bg-white dark:bg-slate-800 border-2 border-yellow-200 dark:border-yellow-800 rounded-xl shadow-md overflow-hidden"
                >
                  <div className="p-8">
                    <div className="text-xs font-semibold text-yellow-600 dark:text-yellow-400 uppercase tracking-wider mb-2">
                      {res.scholarship.provider}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3 leading-tight pr-4">
                      {res.scholarship.scholarship_name}
                    </h3>
                    <div className="mb-6 p-3 bg-yellow-50 dark:bg-slate-700 rounded text-sm text-yellow-800 dark:text-yellow-100">
                      <strong>Verification Required:</strong>
                      <ul className="list-disc pl-4 mt-1">
                        {res.reasons.map((r: string, i: number) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                    <a href={res.scholarship.official_apply_link} target="_blank" rel="noopener noreferrer" className="inline-block w-full">
                      <button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-semibold py-3 px-4 rounded-lg transition-all">
                        Check Official Site →
                      </button>
                    </a>
                  </div>
                </div>
              ))}
              {evaluationResults.checkDetails.length === 0 && (
                <div className="col-span-full p-8 text-center bg-slate-50 dark:bg-slate-800 rounded-xl border border-dashed border-slate-300">
                  <p className="text-slate-500">No scholarships found in this category.</p>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
                setFormData(initialFormData);
                setCaptchaCode(generateCaptcha());
                setErrors({});
                setTouchedFields(new Set());
                setEmailSent(false);
                setEvaluationResults({ eligible: [], checkDetails: [], notEligible: [] });
              }}
              className="bg-white dark:bg-slate-800 border-2 border-orange-500 text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-slate-700 font-semibold px-8 py-3 rounded-lg transition-all duration-200"
            >
              Check Another Profile
            </Button>
            <Button
              onClick={() => {
                window.location.href = "https://scholarships.gov.in/";
              }}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Visit National Scholarship Portal
            </Button>
          </div>

          {/* Footer Note */}
          <div className="mt-16 bg-gradient-to-r from-teal-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 border-l-4 border-teal-500 dark:border-teal-400 rounded-lg p-8 text-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">Important Information</h3>
            <p className="text-sm text-slate-600 dark:text-slate-100 max-w-2xl mx-auto">
              Scholarships are filtered using strict deterministic rules based on official criteria. 
              Always review the exact official requirements on the destination portal before applying. 
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} id="eligibility-form" className="py-16 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Check Your <span className="text-orange-500">Scholarship</span> Eligibility
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Complete the form below to discover scholarships that match your profile. 
            All fields are mandatory to ensure accurate matching.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-1/2 h-1.5 bg-gray-200 -translate-y-1/2 z-0 rounded-full" />
            <div
              className="absolute left-0 top-1/2 h-1.5 bg-gradient-to-r from-orange-500 to-teal-500 -translate-y-1/2 z-0 transition-all duration-700 rounded-full shadow-lg"
              style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
            />
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isCompleted = currentStep > step.id;
              const isCurrent = currentStep === step.id;
              return (
                <div
                  key={step.id}
                  className="relative z-10 flex flex-col items-center"
                >
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-3 transition-all duration-300 shadow-lg ${
                      isCompleted
                        ? "bg-teal-500 border-teal-500 text-white shadow-teal-300"
                        : isCurrent
                        ? "bg-orange-500 border-orange-500 text-white shadow-orange-300 scale-110"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <span
                    className={`mt-3 text-xs sm:text-sm font-semibold text-center hidden sm:block transition-colors duration-300 ${
                      isCurrent ? "text-orange-600 font-bold" : isCompleted ? "text-teal-600" : "text-gray-400"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <Card className="border-2 border-orange-200 shadow-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 border-b-0">
            <CardTitle className="flex items-center gap-3 text-xl text-white">
              {(() => {
                const CurrentIcon = STEPS[currentStep - 1].icon;
                return <CurrentIcon className="w-6 h-6" />;
              })()}
              {STEPS[currentStep - 1].title}
              <span className="ml-auto text-sm font-light text-orange-100">
                Step {currentStep} of 4
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-10 pb-8">
            {/* Step 1: Personal Details */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <FormField
                  label="Full Name"
                  error={errors.fullName}
                  required
                >
                  <Input
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    className={errors.fullName ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField label="Email" error={errors.email} required>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className={errors.email ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField label="Phone Number" error={errors.phoneNumber} required>
                  <Input
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                    className={errors.phoneNumber ? "border-red-500" : ""}
                  />
                </FormField>

                <div>
                  <FormField label="Gender" error={errors.gender} required>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => handleInputChange("gender", value)}
                    >
                      <SelectTrigger className={errors.gender ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        {GENDERS.map((gender) => (
                          <SelectItem key={gender} value={gender}>
                            {gender}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                  {formData.gender === "Other" && (
                    <div className="mt-3">
                      <FormField label="Please specify your gender" required>
                        <Input
                          placeholder="e.g., Non-binary, Prefer to self-describe"
                          value={formData.genderOther}
                          onChange={(e) => handleInputChange("genderOther", e.target.value)}
                          className="border-teal-300 focus:border-teal-500"
                        />
                      </FormField>
                    </div>
                  )}
                </div>

                <FormField label="Date of Birth" error={errors.dateOfBirth} required>
                  <Input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                    className={errors.dateOfBirth ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField label="Marital Status" error={errors.maritalStatus} required>
                  <Select
                    value={formData.maritalStatus}
                    onValueChange={(value) => handleInputChange("maritalStatus", value)}
                  >
                    <SelectTrigger className={errors.maritalStatus ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select marital status" />
                    </SelectTrigger>
                    <SelectContent>
                      {MARITAL_STATUSES.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>

                <div>
                  <FormField label="Parent Profession" error={errors.parentProfession} required>
                    <Select
                      value={formData.parentProfession}
                      onValueChange={(value) => handleInputChange("parentProfession", value)}
                    >
                      <SelectTrigger className={errors.parentProfession ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select parent profession" />
                      </SelectTrigger>
                      <SelectContent>
                        {PARENT_PROFESSIONS.map((profession) => (
                          <SelectItem key={profession} value={profession}>
                            {profession}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                  {formData.parentProfession === "Other" && (
                    <div className="mt-3 w-1/2">
                      <FormField label="Please specify" required>
                        <Input
                          placeholder="Enter profession"
                          value={formData.parentProfessionOther}
                          onChange={(e) => handleInputChange("parentProfessionOther", e.target.value)}
                          className="border-teal-300 focus:border-teal-500 text-sm"
                        />
                      </FormField>
                    </div>
                  )}
                </div>

                <div>
                  <FormField label="Religion" error={errors.religion} required>
                    <Select
                      value={formData.religion}
                      onValueChange={(value) => handleInputChange("religion", value)}
                    >
                      <SelectTrigger className={errors.religion ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select religion" />
                      </SelectTrigger>
                      <SelectContent>
                        {RELIGIONS.map((religion) => (
                          <SelectItem key={religion} value={religion}>
                            {religion}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                  {formData.religion === "Other" && (
                    <div className="mt-3 w-1/2">
                      <FormField label="Please specify" required>
                        <Input
                          placeholder="Enter religion"
                          value={formData.religionOther}
                          onChange={(e) => handleInputChange("religionOther", e.target.value)}
                          className="border-teal-300 focus:border-teal-500 text-sm"
                        />
                      </FormField>
                    </div>
                  )}
                </div>

                <FormField label="Domicile State/UT" error={errors.domicileState} required>
                  <Select
                    value={formData.domicileState}
                    onValueChange={(value) => handleInputChange("domicileState", value)}
                  >
                    <SelectTrigger className={errors.domicileState ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select state/UT" />
                    </SelectTrigger>
                    <SelectContent>
                      {INDIAN_STATES.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>

                <div>
                  <FormField label="Community" error={errors.category} required>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => handleInputChange("category", value)}
                    >
                      <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select community" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                  {formData.category === "Other" && (
                    <div className="mt-3">
                      <FormField label="Please specify your community" required>
                        <Input
                          placeholder="Enter your community"
                          value={formData.categoryOther}
                          onChange={(e) => handleInputChange("categoryOther", e.target.value)}
                          className="border-teal-300 focus:border-teal-500"
                        />
                      </FormField>
                    </div>
                  )}
                </div>

                <div>
                  <FormField label="Application Type" error={errors.applicationType} required>
                    <Select
                      value={formData.applicationType}
                      onValueChange={(value) => handleInputChange("applicationType", value)}
                    >
                      <SelectTrigger className={errors.applicationType ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select application type" />
                      </SelectTrigger>
                      <SelectContent>
                        {APPLICATION_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                </div>
              </div>
            )}

            {/* Step 2: Academic Information */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <FormField label="Institute Name" error={errors.instituteName} required>
                  <Input
                    placeholder="Enter your institute name"
                    value={formData.instituteName}
                    onChange={(e) => handleInputChange("instituteName", e.target.value)}
                    className={errors.instituteName ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField label="Course Name" error={errors.courseName} required>
                  <Input
                    placeholder="Enter your course name"
                    value={formData.courseName}
                    onChange={(e) => handleInputChange("courseName", e.target.value)}
                    className={errors.courseName ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField label="Mode of Study" error={errors.modeOfStudy} required>
                  <Select
                    value={formData.modeOfStudy}
                    onValueChange={(value) => handleInputChange("modeOfStudy", value)}
                  >
                    <SelectTrigger className={errors.modeOfStudy ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select mode of study" />
                    </SelectTrigger>
                    <SelectContent>
                      {STUDY_MODES.map((mode) => (
                        <SelectItem key={mode} value={mode}>
                          {mode}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>

                <FormField
                  label="Previous Class Percentage"
                  error={errors.previousClassPercentage}
                  required
                >
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    placeholder="Enter percentage (0-100)"
                    value={formData.previousClassPercentage}
                    onChange={(e) =>
                      handleInputChange("previousClassPercentage", e.target.value)
                    }
                    className={errors.previousClassPercentage ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField
                  label="Previous Course Year"
                  error={errors.previousCourseYear}
                  required
                >
                  <Input
                    type="number"
                    min="1990"
                    max={new Date().getFullYear()}
                    placeholder="Enter year (e.g., 2023)"
                    value={formData.previousCourseYear}
                    onChange={(e) => handleInputChange("previousCourseYear", e.target.value)}
                    className={errors.previousCourseYear ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField
                  label="Previous Board/University"
                  error={errors.previousBoardUniversity}
                  required
                >
                  <Input
                    placeholder="Enter board/university name"
                    value={formData.previousBoardUniversity}
                    onChange={(e) =>
                      handleInputChange("previousBoardUniversity", e.target.value)
                    }
                    className={errors.previousBoardUniversity ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField
                  label="12th Class Percentage"
                  error={errors.class12Percentage}
                  required
                >
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    placeholder="Enter percentage (0-100)"
                    value={formData.class12Percentage}
                    onChange={(e) => handleInputChange("class12Percentage", e.target.value)}
                    className={errors.class12Percentage ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField label="12th Board" error={errors.class12Board} required>
                  <Input
                    placeholder="Enter 12th board name"
                    value={formData.class12Board}
                    onChange={(e) => handleInputChange("class12Board", e.target.value)}
                    className={errors.class12Board ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField
                  label="10th Class Percentage"
                  error={errors.class10Percentage}
                  required
                >
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    placeholder="Enter percentage (0-100)"
                    value={formData.class10Percentage}
                    onChange={(e) => handleInputChange("class10Percentage", e.target.value)}
                    className={errors.class10Percentage ? "border-red-500" : ""}
                  />
                </FormField>
              </div>
            )}

            {/* Step 3: Financial Details */}
            {currentStep === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <FormField
                  label="Annual Family Income (₹)"
                  error={errors.annualFamilyIncome}
                  required
                >
                  <Input
                    type="number"
                    min="0"
                    placeholder="Enter annual income"
                    value={formData.annualFamilyIncome}
                    onChange={(e) => handleInputChange("annualFamilyIncome", e.target.value)}
                    className={errors.annualFamilyIncome ? "border-red-500" : ""}
                  />
                </FormField>

                <FormField label="Is Disabled" error={errors.isDisabled} required>
                  <Select
                    value={formData.isDisabled}
                    onValueChange={(value) => handleInputChange("isDisabled", value)}
                  >
                    <SelectTrigger className={errors.isDisabled ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </FormField>

                <FormField label="Hosteler" error={errors.hosteler} required>
                  <Select
                    value={formData.hosteler}
                    onValueChange={(value) => handleInputChange("hosteler", value)}
                  >
                    <SelectTrigger className={errors.hosteler ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Yes</SelectItem>
                      <SelectItem value="No">No</SelectItem>
                    </SelectContent>
                  </Select>
                </FormField>

                <FormField label="Parents Not Alive" error={errors.parentsNotAlive} required>
                  <Select
                    value={formData.parentsNotAlive}
                    onValueChange={(value) => handleInputChange("parentsNotAlive", value)}
                  >
                    <SelectTrigger className={errors.parentsNotAlive ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Both Alive">Both Alive</SelectItem>
                      <SelectItem value="One Parent Deceased">One Parent Deceased</SelectItem>
                      <SelectItem value="Both Deceased">Both Deceased</SelectItem>
                    </SelectContent>
                  </Select>
                </FormField>

                <FormField
                  label="Scholarship Category"
                  error={errors.scholarshipCategory}
                  required
                  className="md:col-span-2"
                >
                  <Select
                    value={formData.scholarshipCategory}
                    onValueChange={(value) => handleInputChange("scholarshipCategory", value)}
                  >
                    <SelectTrigger className={errors.scholarshipCategory ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select scholarship category" />
                    </SelectTrigger>
                    <SelectContent>
                      {SCHOLARSHIP_CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
              </div>
            )}

            {/* Step 4: Security Verification */}
            {currentStep === 4 && (
              <div className="max-w-md mx-auto space-y-6">
                <div className="bg-gradient-to-br from-orange-50 to-teal-50 rounded-xl p-6 border border-orange-200">
                  <p className="text-sm text-muted-foreground mb-4 text-center">
                    Please enter the captcha code shown below to verify you are human.
                  </p>
                  
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="bg-white px-6 py-4 rounded-lg border-2 border-dashed border-orange-300 shadow-inner">
                      <span
                        className="text-2xl font-mono font-bold tracking-[0.3em] select-none"
                        style={{
                          background: "linear-gradient(135deg, #f97316 0%, #14b8a6 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
                        }}
                      >
                        {captchaCode}
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={refreshCaptcha}
                      className="border-teal-500 text-teal-600 hover:bg-teal-50"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>

                  <FormField label="Enter Captcha Code" error={errors.captchaInput} required>
                    <Input
                      placeholder="Enter the code above"
                      value={formData.captchaInput}
                      onChange={(e) => handleInputChange("captchaInput", e.target.value)}
                      className={`text-center text-lg tracking-wider ${
                        errors.captchaInput ? "border-red-500" : ""
                      }`}
                    />
                  </FormField>
                </div>

                <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                  <h4 className="font-semibold text-teal-700 mb-2 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5" />
                    Ready to Submit
                  </h4>
                  <p className="text-sm text-teal-600">
                    By submitting this form, you agree to our terms and conditions. 
                    Your data will be securely processed to find matching scholarships.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-200 gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentStep < 4 ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 font-semibold px-8"
                >
                  Next Step
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isFetching}
                  className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 font-semibold px-8"
                >
                  {isFetching ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Matching...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Submit Application
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
});

EligibilityForm.displayName = "EligibilityForm";

// Helper component for form fields
function FormField({
  label,
  error,
  required,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      <Label className="text-sm font-semibold text-foreground block">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <div className="relative">
        {children}
      </div>
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1.5 mt-1.5 font-medium">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
