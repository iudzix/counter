import React from 'react';
import { useCourseStore } from '../store/CourseStore';

interface DropButtonProps {
  courseId: string;
}

const DropButton: React.FC<DropButtonProps> = ({ courseId }) => {
  const { dropCourse } = useCourseStore();
  return <button onClick={() => dropCourse(courseId)}>ยุติการลงทะเบียน</button>;
};

export default DropButton;