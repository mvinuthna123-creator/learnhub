export interface Course {
  id: number;
  title: string;
  category: string;
  level: string;
  hours: number;
  price: number;
  instructor: string;
  description: string;
}

export interface Enrollment {
  id: number;
  courseId: number;
  name: string;
  email: string;
  date: string;
}
