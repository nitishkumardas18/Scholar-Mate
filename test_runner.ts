import { evaluateEligibility, StudentProfile, Scholarship } from './lib/matching-engine';
import * as fs from 'fs';
import * as path from 'path';

// Load real scholarships
const dataPath = path.join('E:/anjali/output/supabase_import_ready.json');
const rawData = fs.readFileSync(dataPath, 'utf-8');
const scholarships: Scholarship[] = JSON.parse(rawData);

const profiles: { name: string; data: StudentProfile }[] = [
  {
    name: "Bihar OBC Student",
    data: {
      state: "Bihar",
      category: "OBC",
      gender: "Male",
      income: 150000,
      course: "B.Tech",
      year: "1st Year",
      marks10: 85,
      marks12: 80,
      isMinority: false,
      isDisabled: false
    }
  },
  {
    name: "Female B.Tech Student (General, High Marks)",
    data: {
      state: "Maharashtra",
      category: "General",
      gender: "Female",
      income: 500000,
      course: "B.Tech",
      year: "1st Year",
      marks10: 95,
      marks12: 90,
      isMinority: false,
      isDisabled: false
    }
  },
  {
    name: "Minority Student (Muslim, Low Income)",
    data: {
      state: "Uttar Pradesh",
      category: "General",
      gender: "Male",
      income: 120000,
      course: "B.A",
      year: "2nd Year",
      marks10: 75,
      marks12: 70,
      isMinority: true,
      isDisabled: false
    }
  },
  {
    name: "Disabled Student",
    data: {
      state: "Karnataka",
      category: "General",
      gender: "Male",
      income: 200000,
      course: "B.Sc",
      year: "1st Year",
      marks10: 60,
      marks12: 65,
      isMinority: false,
      isDisabled: true
    }
  },
  {
    name: "High Income Student (General)",
    data: {
      state: "Delhi",
      category: "General",
      gender: "Male",
      income: 1500000,
      course: "B.Com",
      year: "3rd Year",
      marks10: 80,
      marks12: 85,
      isMinority: false,
      isDisabled: false
    }
  },
  {
    name: "Low Income SC Student",
    data: {
      state: "Madhya Pradesh",
      category: "SC",
      gender: "Male",
      income: 50000,
      course: "B.Tech",
      year: "1st Year",
      marks10: 65,
      marks12: 60,
      isMinority: false,
      isDisabled: false
    }
  }
];

let report = `# Scholar-Mate Matching Engine V1.5 Test Report\n\n`;
report += `Tested against ${scholarships.length} verified real scholarships.\n\n`;

for (const profile of profiles) {
  report += `## Profile: ${profile.name}\n`;
  report += `**Inputs:** State: ${profile.data.state} | Category: ${profile.data.category} | Gender: ${profile.data.gender} | Income: ₹${profile.data.income} | Minority: ${profile.data.isMinority} | Disabled: ${profile.data.isDisabled}\n\n`;
  
  const results = evaluateEligibility(profile.data, scholarships);
  
  report += `### Eligible (${results.eligible.length})\n`;
  if (results.eligible.length === 0) report += `*None*\n`;
  results.eligible.forEach(res => {
    report += `- ✅ **${res.scholarship.scholarship_name}** (${res.scholarship.provider})\n`;
  });
  
  report += `\n### Check Details (${results.checkDetails.length})\n`;
  if (results.checkDetails.length === 0) report += `*None*\n`;
  results.checkDetails.forEach(res => {
    report += `- ⚠️ **${res.scholarship.scholarship_name}** (${res.reasons.join(', ')})\n`;
  });
  
  report += `\n---\n\n`;
}

fs.writeFileSync('C:/Users/nitis/.gemini/antigravity/brain/f7e53c5a-b2fb-485f-bc69-4466ae6757b3/matching_engine_test_report.md', report, 'utf-8');
console.log("Test report generated successfully.");
