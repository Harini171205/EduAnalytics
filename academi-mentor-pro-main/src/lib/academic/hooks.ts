import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useAuth } from "@/lib/auth";

export interface StudentRow {
  id: string; user_id: string; register_number: string; department: string;
  year: number; semester: number; previous_gpa: number; backlogs: number;
  study_hours: number; participation: number; credits_earned: number;
}

export function useMyStudent() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["me-student", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await api.get('/students/me');
      return data.student as StudentRow | null;
    },
  });
}

export function useMyProfile() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["me-profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await api.get('/auth/me');
      return data.user;
    },
  });
}

export function useAttendance(studentId?: string) {
  return useQuery({
    queryKey: ["attendance", studentId],
    enabled: !!studentId,
    queryFn: async () => {
      const { data } = await api.get(`/attendance/${studentId}`);
      return data.attendance ?? [];
    },
  });
}

export function useMarks(studentId?: string) {
  return useQuery({
    queryKey: ["marks", studentId],
    enabled: !!studentId,
    queryFn: async () => {
      const { data } = await api.get(`/results/marks/${studentId}`);
      return data.marks ?? [];
    },
  });
}

export function useCoding(studentId?: string) {
  return useQuery({
    queryKey: ["coding", studentId],
    enabled: !!studentId,
    queryFn: async () => {
      const { data } = await api.get(`/results/coding/${studentId}`);
      return data.scores ?? [];
    },
  });
}

export function useMcq(studentId?: string) {
  return useQuery({
    queryKey: ["mcq", studentId],
    enabled: !!studentId,
    queryFn: async () => {
      const { data } = await api.get(`/results/mcq/${studentId}`);
      return data.scores ?? [];
    },
  });
}
