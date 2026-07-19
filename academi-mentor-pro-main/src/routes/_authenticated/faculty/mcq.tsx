import { createFileRoute } from "@tanstack/react-router";
import { FacultyEntry } from "@/components/FacultyEntry";
export const Route = createFileRoute("/_authenticated/faculty/mcq")({ component: () => <FacultyEntry kind="mcq" title="MCQ Scores Entry" /> });
