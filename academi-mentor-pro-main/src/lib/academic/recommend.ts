export interface Recommendation {
  subject: string;
  title: string;
  url: string;
  type: "YouTube" | "NPTEL" | "GeeksforGeeks" | "LeetCode" | "HackerRank" | "PDF" | "Tips";
  reason: string;
}

interface SubjectScore { subject: string; score: number; }

const CATALOG: Record<string, Recommendation[]> = {
  java: [
    { subject: "Java", title: "Java Full Course – freeCodeCamp", url: "https://www.youtube.com/watch?v=grEKMHGYyns", type: "YouTube", reason: "Foundation to advanced Java" },
    { subject: "Java", title: "GeeksforGeeks Java Tutorial", url: "https://www.geeksforgeeks.org/java/", type: "GeeksforGeeks", reason: "Topic-wise notes" },
    { subject: "Java", title: "Java Practice Problems", url: "https://www.hackerrank.com/domains/java", type: "HackerRank", reason: "Hands-on coding practice" },
  ],
  sql: [
    { subject: "SQL", title: "SQL Tutorial – Mosh", url: "https://www.youtube.com/watch?v=7S_tz1z_5bA", type: "YouTube", reason: "Complete SQL walkthrough" },
    { subject: "SQL", title: "LeetCode SQL 50", url: "https://leetcode.com/studyplan/top-sql-50/", type: "LeetCode", reason: "Interview-style practice" },
    { subject: "SQL", title: "NPTEL Database Management", url: "https://nptel.ac.in/courses/106106220", type: "NPTEL", reason: "Structured academic course" },
  ],
  "data structures": [
    { subject: "Data Structures", title: "DSA Playlist – Striver", url: "https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz", type: "YouTube", reason: "Popular DSA sheet" },
    { subject: "Data Structures", title: "LeetCode Top Interview 150", url: "https://leetcode.com/studyplan/top-interview-150/", type: "LeetCode", reason: "Curated problem set" },
  ],
  "operating systems": [
    { subject: "Operating Systems", title: "NPTEL OS by Prof. Sorav Bansal", url: "https://nptel.ac.in/courses/106108101", type: "NPTEL", reason: "Rigorous academic OS course" },
    { subject: "Operating Systems", title: "GfG Operating Systems", url: "https://www.geeksforgeeks.org/operating-systems/", type: "GeeksforGeeks", reason: "Concept notes + MCQs" },
  ],
  "computer networks": [
    { subject: "Computer Networks", title: "NPTEL Computer Networks", url: "https://nptel.ac.in/courses/106105183", type: "NPTEL", reason: "Full academic syllabus" },
  ],
  "machine learning": [
    { subject: "Machine Learning", title: "Andrew Ng ML Specialization", url: "https://www.coursera.org/specializations/machine-learning-introduction", type: "YouTube", reason: "Industry-standard ML foundation" },
  ],
  "web development": [
    { subject: "Web Development", title: "The Odin Project", url: "https://www.theodinproject.com/", type: "PDF", reason: "Free full-stack curriculum" },
  ],
};

export function generateRecommendations(subjectScores: SubjectScore[], attendance: number): Recommendation[] {
  const out: Recommendation[] = [];
  for (const { subject, score } of subjectScores) {
    const key = subject.toLowerCase();
    const threshold = key.includes("sql") ? 60 : 50;
    if (score < threshold) {
      const match = Object.entries(CATALOG).find(([k]) => key.includes(k));
      if (match) out.push(...match[1].map((r) => ({ ...r, reason: `${r.reason} — your score (${score}) is below ${threshold}` })));
    }
  }
  if (attendance < 75) {
    out.push({
      subject: "Attendance",
      title: "How to Improve Class Attendance & Focus",
      url: "https://www.youtube.com/watch?v=fLJsdqxnZb0",
      type: "Tips",
      reason: `Your attendance is ${attendance.toFixed(0)}% (below the 75% minimum)`,
    });
  }
  return out;
}
