import React from 'react';
import { useCourseStore } from '../store/CourseStore';

const CourseDrop: React.FC = () => {
  const { droppedCourses } = useCourseStore();

  return (
    <div className="course-list-container">
      <h3>รายชื่อวิชาที่ยุติ</h3>
      {droppedCourses.length === 0 ? (
        <p className="no-courses">ยังไม่มีรายวิชาที่ยุติ</p>
      ) : (
        <div className="course-list">
          {droppedCourses.map((course) => (
            <div key={course.id} className="course-item">
              <p>
                <strong>รหัสวิชา:</strong> {course.code}
              </p>
              <p>
                <strong>ชื่อวิชา:</strong> {course.thaiName} ({course.engName})
              </p>
              <p>
                <strong>หน่วยกิต:</strong> {course.credits}
              </p>
              <p>
                <strong>ชื่ออาจารย์:</strong> {course.instructor}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseDrop;