import React, { useState } from 'react';
import { useCourseStore } from '../store/CourseStore';

const courseData = {
  "10301211": { thaiName: "คณิตศาสตร์สำหรับวิทยาการคอมพิวเตอร์", engName: "Mathematics for Computer Science", instructor: "อาจารย์ ดร.พยุงศักดิ์ เกษมสำราญ", credits: 3 },
  "10301222": { thaiName: "โครงสร้างข้อมูลและอัลกอริทึม", engName: "Data Structure and Algorithm", instructor: "ผู้ช่วยศาสตราจารย์ ดร.ปวีณ เขื่อนแก้ว", credits: 3 },
  "10301223": { thaiName: "ฐานข้อมูลโครงสร้างเชิงสัมพันธ์", engName: "Structure Relational Database", instructor: "อาจารย์ อรรถวิท ชังคมานนท์", credits: 3 },
  "10301225": { thaiName: "วิศวกรรมซอฟต์แวร์", engName: "Software Engineering", instructor: "ผู้ช่วยศาสตราจารย์ ดร.สมนึก สินธุปวน , อาจารย์อลงกต กองมณี", credits: 3 },
  "10301231": { thaiName: "เว็บเทคโนโลยี", engName: "Web Technology", instructor: "อาจารย์ อรรถวิท ชังคมานนท์", credits: 3 },
  "10700313": { thaiName: "ภาษาอังกฤษเชิงวิทยาศาสตร์และนวัตกรรม", engName: "English for Science and Innovation", instructor: "อาจารย์กนกวรรณ สัมพันธ์", credits: 3 },
};

const CourseForm: React.FC = () => {
  const [code, setCode] = useState('');
  const [thaiName, setThaiName] = useState('');
  const [engName, setEngName] = useState('');
  const [credits, setCredits] = useState(0);
  const [instructor, setInstructor] = useState('');
  const [grade, setGrade] = useState<string>('');

  const { addCourse } = useCourseStore();

  const handleCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCode = e.target.value;
    setCode(selectedCode);

    const courseInfo = courseData[selectedCode];
    if (courseInfo) {
      setThaiName(courseInfo.thaiName);
      setEngName(courseInfo.engName);
      setInstructor(courseInfo.instructor);
      setCredits(courseInfo.credits);
    } else {
      setThaiName('');
      setEngName('');
      setInstructor('');
      setCredits(0);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code && thaiName && credits) {
      addCourse({
        code,
        thaiName,
        engName,
        credits: Number(credits),
        instructor,
        grade: grade ? Number(grade) : null,
      });
      setCode('');
      setThaiName('');
      setEngName('');
      setCredits(0);
      setInstructor('');
      setGrade('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="course-form">
      <h3>เพิ่มรายวิชา</h3>
      
      {/* รหัสวิชา */}
      <div className="form-group">
        <label htmlFor="code">รหัสวิชา:</label>
        <select 
          id="code" 
          value={code} 
          onChange={handleCodeChange} 
          required
        >
          <option value="" disabled>- เลือกรหัสวิชา -</option>
          {Object.keys(courseData).map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>

      {/* ชื่อวิชา (ไทย) - ป้องกันการแก้ไข */}
      <div className="form-group">
        <label htmlFor="thaiName">ชื่อวิชา (ไทย):</label>
        <input 
          type="text" 
          id="thaiName" 
          value={thaiName}
          readOnly
          required
          className="read-only-input"
        />
      </div>

      {/* ชื่อวิชา (อังกฤษ) - ป้องกันการแก้ไข */}
      <div className="form-group">
        <label htmlFor="engName">ชื่อวิชา (อังกฤษ):</label>
        <input 
          type="text" 
          id="engName" 
          value={engName}
          readOnly
          className="read-only-input"
        />
      </div>

      {/* ชื่ออาจารย์ - ป้องกันการแก้ไข */}
      <div className="form-group">
        <label htmlFor="instructor">ชื่ออาจารย์:</label>
        <input 
          type="text" 
          id="instructor" 
          value={instructor}
          readOnly
          className="read-only-input"
        />
      </div>
      
      {/* หน่วยกิต - ป้องกันการแก้ไข */}
      <div className="form-group">
        <label htmlFor="credits">หน่วยกิต:</label>
        <select
          id="credits"
          value={credits}
          readOnly
          disabled
          required
          className="read-only-input"
        >
          <option value={0}>-</option>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
        </select>
      </div>

      {/* เกรด */}
      <div className="form-group">
        <label htmlFor="grade">เกรด:</label>
        <select 
          id="grade" 
          value={grade} 
          required
          onChange={(e) => setGrade(e.target.value)}
        >
          <option value="" disabled>เลือกเกรด</option>
          <option value="4.0">4.0</option>
          <option value="3.5">3.5</option>
          <option value="3.0">3.0</option>
          <option value="2.5">2.5</option>
          <option value="2.0">2.0</option>
          <option value="1.5">1.5</option>
          <option value="1.0">1.0</option>
          <option value="0.5">0.5</option>
          <option value="0.0">0.0</option>
        </select>
      </div>
      
      <button type="submit" className="submit-button">บันทึก</button>
    </form>
  );
};

export default CourseForm;