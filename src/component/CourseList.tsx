import React from 'react';
import { useCourseStore } from '../store/CourseStore';
import DropButton from './DropButton';

const CourseList: React.FC = () => {
  const { courses, calculateGPA } = useCourseStore();
  const gpa = calculateGPA();

  return (
    <div className="course-list-container">
      <h3>รายวิชาที่ลงทะเบียน</h3>
      <div className="gpa-display">
        <p>เกรดเฉลี่ย (GPA): <span className="gpa-value">{gpa.toFixed(2)}</span></p>
      </div>

      {courses.length === 0 ? (
        <p className="no-courses">ยังไม่มีรายวิชาที่ลงทะเบียน</p>
      ) : (
        <div className="course-list">
          {courses.map((course) => (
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
              <p>
                <strong>เกรด:</strong> <span className="grade-value">{course.grade !== null ? course.grade : 'N/A'}</span>
              </p>
              <div className="button-group">
                <DropButton courseId={course.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;