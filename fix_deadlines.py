import json
import os

DB_PATH = "E:/anjali/Scholar-mate/lib/scholarships.json"

def fix_deadlines():
    with open(DB_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    for sch in data:
        if not sch.get("deadline") or sch["deadline"].strip() == "":
            sch["deadline"] = "To be announced"

    with open(DB_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4)
        
    print("Fixed blank deadlines.")

if __name__ == "__main__":
    fix_deadlines()
