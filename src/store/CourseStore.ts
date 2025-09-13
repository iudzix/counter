import { create } from 'zustand';

interface Course {
  id: string;
  code: string;
  thaiName: string;
  engName: string;
  credits: number;
  instructor: string;
  grade: number | null;
}

interface CourseStoreState {
  courses: Course[];
  droppedCourses: Course[];
  addCourse: (course: Omit<Course, 'id'>) => void;
  dropCourse: (courseId: string) => void;
  calculateGPA: () => number;
}

export const useCourseStore = create<CourseStoreState>((set, get) => ({
  courses: [],
  droppedCourses: [],

  addCourse: (course) =>
    set((state) => ({
      courses: [...state.courses, { ...course, id: Date.now().toString() }],
    })),

  dropCourse: (courseId) =>
    set((state) => {
      const courseToDrop = state.courses.find((c) => c.id === courseId);
      if (!courseToDrop) return state;

      const updatedCourses = state.courses.filter((c) => c.id !== courseId);
      const updatedDroppedCourses = [...state.droppedCourses, courseToDrop];

      return {
        courses: updatedCourses,
        droppedCourses: updatedDroppedCourses,
      };
    }),

  calculateGPA: () => {
    const { courses } = get();
    if (courses.length === 0) return 0;

    const totalPoints = courses.reduce((sum, course) => {
      if (course.grade === null) return sum;
      return sum + course.grade * course.credits;
    }, 0);

    const totalCredits = courses.reduce((sum, course) => {
      if (course.grade === null) return sum;
      return sum + course.credits;
    }, 0);

    return totalCredits === 0 ? 0 : totalPoints / totalCredits;
  },
}));