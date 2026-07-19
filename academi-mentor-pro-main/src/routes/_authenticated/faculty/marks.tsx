import { createFileRoute } from "@tanstack/react-router";
import { FacultyEntry } from "@/components/FacultyEntry";
export const Route = createFileRoute("/_authenticated/faculty/marks")({ component: () => <FacultyEntry kind="marks" title="Marks Entry" /> });
