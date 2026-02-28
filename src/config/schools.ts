import path from "path";

// Filename for the schools CSV provided by the user
export const SCHOOLS_CSV_FILENAME = "SCHOOL PERFORMANCE REPORT Uthukela.csv";

// Helper to resolve the CSV path from the repo root (useful for server-side imports)
export const getSchoolsCsvPath = () => path.join(process.cwd(), SCHOOLS_CSV_FILENAME);

export default {
  SCHOOLS_CSV_FILENAME,
  getSchoolsCsvPath,
};
