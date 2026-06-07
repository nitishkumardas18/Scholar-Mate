import csv

INPUT_CSV = "E:/anjali/output/final_clean_database_v2.csv"
OUTPUT_CSV = "E:/anjali/output/supabase_import_final.csv"

MAPPING = {
    "Scholarship_Name": "scholarship_name",
    "Provider": "provider",
    "State": "state",
    "Category": "category",
    "Gender": "gender",
    "Income_Limit_INR": "income_limit_inr",
    "10th_Marks_Req": "marks_10",
    "12th_Marks_Req": "marks_12",
    "Course_Eligibility": "course_eligibility",
    "Current_Year_Eligibility": "current_year",
    "Minority_Requirement": "minority_requirement",
    "Disability_Requirement": "disability_requirement",
    "Required_Documents": "required_documents",
    "Benefits": "benefits",
    "Deadline": "deadline",
    "Official_Apply_Link": "official_apply_link"
}

def transform_csv():
    with open(INPUT_CSV, "r", encoding="utf-8") as fin:
        reader = csv.DictReader(fin)
        rows = list(reader)

    # Convert blank deadlines to "To be announced" just in case, like we did for the JSON
    new_rows = []
    for row in rows:
        new_row = {}
        for old_key, new_key in MAPPING.items():
            val = row.get(old_key, "")
            if new_key == "deadline" and not val.strip():
                val = "To be announced"
            new_row[new_key] = val
        new_rows.append(new_row)

    target_headers = list(MAPPING.values())

    with open(OUTPUT_CSV, "w", encoding="utf-8", newline="") as fout:
        writer = csv.DictWriter(fout, fieldnames=target_headers)
        writer.writeheader()
        writer.writerows(new_rows)

    print(f"HEADER: {','.join(target_headers)}")
    print(f"COUNT: {len(new_rows)}")

if __name__ == "__main__":
    transform_csv()
