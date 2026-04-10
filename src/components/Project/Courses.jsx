import React from "react";
import "./Header.css";

const courses = [
    { title: "HTML & CSS Basics", instructor: "Sara Lee", lessons: 12 },
    { title: "JavaScript for Beginners", instructor: "John Miller", lessons: 18 },
    { title: "React Fundamentals", instructor: "Emily Carter", lessons: 15 },
    { title: "Node.js & Express", instructor: "David Park", lessons: 20 },
];

const CourseList = () => {
    return (
        <div className="course-container">
            <h1 className="course-heading">Available Courses</h1>
            <p className="course-subtext">
                Rendered with map() — each card is a CourseCard component.
            </p>

            <div className="course-grid">
                {courses.map((course, index) => (
                    <div className="course-card" key={index}>
                        <h2 className="course-title">{course.title}</h2>
                        <p>
                            <span className="label">Instructor:</span> {course.instructor}
                        </p>
                        <p>
                            <span className="label">Lessons:</span> {course.lessons}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CourseList;