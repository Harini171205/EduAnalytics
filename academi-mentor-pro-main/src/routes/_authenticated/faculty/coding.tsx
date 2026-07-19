import { createFileRoute } from "@tanstack/react-router";
import { FacultyEntry } from "@/components/FacultyEntry";
export const Route = createFileRoute("/_authenticated/faculty/coding")({ component: () => <FacultyEntry kind="coding" title="Coding Scores Entry" /> });
