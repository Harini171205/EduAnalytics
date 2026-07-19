import { createFileRoute } from "@tanstack/react-router";
import { FacultyEntry } from "@/components/FacultyEntry";
export const Route = createFileRoute("/_authenticated/faculty/attendance")({ component: () => <FacultyEntry kind="attendance" title="Attendance Entry" /> });
