export interface StudentProfile {
  state: string;
  category: string;
  gender: string;
  income: number;
  course: string;
  year: string;
  marks10: number;
  marks12: number;
  isMinority: boolean;
  isDisabled: boolean;
}

export interface Scholarship {
  id?: string;
  scholarship_name: string;
  provider: string;
  state: string;
  category: string;
  gender: string;
  income_limit_inr: number | null;
  marks_10: number | null;
  marks_12: number | null;
  course_eligibility: string;
  current_year: string;
  minority_requirement: boolean;
  disability_requirement: boolean;
  required_documents: string;
  benefits: string;
  deadline: string;
  official_apply_link: string;
}

export type MatchCategory = "Eligible" | "Check Details" | "Not Eligible";

export interface EvaluationResult {
  scholarship: Scholarship;
  status: MatchCategory;
  reasons: string[];
}

export function evaluateEligibility(profile: StudentProfile, scholarships: Scholarship[]): {
  eligible: EvaluationResult[];
  checkDetails: EvaluationResult[];
  notEligible: EvaluationResult[];
} {
  const eligible: EvaluationResult[] = [];
  const checkDetails: EvaluationResult[] = [];
  const notEligible: EvaluationResult[] = [];

  for (const sch of scholarships) {
    let isHardFail = false;
    let needsManualCheck = false;
    const reasons: string[] = [];

    // 1. State Requirement
    const reqState = (sch.state || "").trim().toLowerCase();
    const profState = profile.state.toLowerCase();
    if (reqState && reqState !== "all india" && reqState !== "central" && reqState !== "pan india") {
      if (reqState !== profState) {
        isHardFail = true;
        reasons.push(`Requires domicile in ${sch.state}`);
      }
    }

    // 2. Category Requirement
    const reqCategory = (sch.category || "").trim().toLowerCase();
    const profCategory = profile.category.toLowerCase();
    if (reqCategory && reqCategory !== "all categories" && reqCategory !== "general") {
      // Basic check, could be expanded for sub-categories
      if (!reqCategory.includes(profCategory) && reqCategory !== profCategory) {
        isHardFail = true;
        reasons.push(`Reserved for ${sch.category} category`);
      }
    }

    // 3. Gender Requirement
    const reqGender = (sch.gender || "").trim().toLowerCase();
    const profGender = profile.gender.toLowerCase();
    if (reqGender && reqGender !== "all" && reqGender !== "both") {
      if (reqGender !== profGender) {
        isHardFail = true;
        reasons.push(`Restricted to ${sch.gender} applicants`);
      }
    }

    // 4. Income Limit
    if (sch.income_limit_inr !== null && sch.income_limit_inr > 0) {
      if (profile.income > sch.income_limit_inr) {
        isHardFail = true;
        reasons.push(`Family income exceeds limit of ₹${sch.income_limit_inr}`);
      }
    }

    // 5. Marks Requirement
    if (sch.marks_10 !== null && sch.marks_10 > 0) {
      if (profile.marks10 < sch.marks_10) {
        isHardFail = true;
        reasons.push(`Requires at least ${sch.marks_10}% in 10th standard`);
      }
    }
    
    if (sch.marks_12 !== null && sch.marks_12 > 0) {
      if (profile.marks12 < sch.marks_12) {
        isHardFail = true;
        reasons.push(`Requires at least ${sch.marks_12}% in 12th standard`);
      }
    }

    // 6. Minority Requirement
    if (sch.minority_requirement && !profile.isMinority) {
      isHardFail = true;
      reasons.push("Reserved for minority communities");
    }

    // 7. Disability Requirement
    if (sch.disability_requirement && !profile.isDisabled) {
      isHardFail = true;
      reasons.push("Reserved for specially-abled (PwD) students");
    }

    // 8. Course Eligibility (Soft check - needs manual verification usually unless highly specific)
    const reqCourse = (sch.course_eligibility || "").trim().toLowerCase();
    if (reqCourse && reqCourse !== "all courses") {
      needsManualCheck = true;
      reasons.push(`Verify course eligibility: ${sch.course_eligibility}`);
    }

    // Sort into buckets
    if (isHardFail) {
      notEligible.push({ scholarship: sch, status: "Not Eligible", reasons });
    } else if (needsManualCheck) {
      checkDetails.push({ scholarship: sch, status: "Check Details", reasons });
    } else {
      eligible.push({ scholarship: sch, status: "Eligible", reasons: ["Matches all primary criteria"] });
    }
  }

  return { eligible, checkDetails, notEligible };
}
