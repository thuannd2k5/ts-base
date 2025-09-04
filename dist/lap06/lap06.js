"use strict";
let student1 = {
    id: 1,
    name: "thuan",
    email: "thuan@gmail.com",
    isPremium: true,
    contact: "0123456789"
};
let student2 = {
    id: 2,
    name: "ndt",
    email: "ndt@gmail.com",
    isPremium: true,
    contact: "0987654432"
};
let course1 = {
    courseId: 1,
    title: "Typescript",
    price: 1000,
    students: []
};
let course2 = {
    courseId: 1,
    title: "React",
    price: 1000,
    students: []
};
const registerStudentToCourse = (student, course) => {
    course.students.push(student);
    return course;
};
const printCourseInfo = (course) => {
    console.log("Tên khóa học : ", course.title);
    if (course.students.length === 0) {
        console.log("Chưa có học viên nào đăng ký");
    }
    else {
        const studentList = course.students.map(item => item.name);
        console.log("Danh sách học viên đăng ký : ", studentList.join(","));
    }
};
registerStudentToCourse(student1, course1);
registerStudentToCourse(student2, course1);
// registerStudentToCourse(student2, course2);
printCourseInfo(course1);
printCourseInfo(course2);
