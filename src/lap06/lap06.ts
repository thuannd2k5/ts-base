type TStudent = {
    id: number,
    name: string,
    email: string,
    isPremium: boolean,
    contact: string | number
}
type TCourse = {
    courseId: number,
    title: string,
    price: number,
    students: TStudent[]
}

let student1: TStudent = {
    id: 1,
    name: "thuan",
    email: "thuan@gmail.com",
    isPremium: true,
    contact: "0123456789"
}
let student2: TStudent = {
    id: 2,
    name: "ndt",
    email: "ndt@gmail.com",
    isPremium: true,
    contact: "0987654432"
}


let course1: TCourse = {
    courseId: 1,
    title: "Typescript",
    price: 1000,
    students: []
}
let course2: TCourse = {
    courseId: 1,
    title: "React",
    price: 1000,
    students: []
}

const registerStudentToCourse = (student: TStudent, course: TCourse) => {
    course.students.push(student);
    return course;
}

const printCourseInfo = (course: TCourse) => {
    console.log("Tên khóa học : ", course.title);
    if (course.students.length === 0) {
        console.log("Chưa có học viên nào đăng ký");
    } else {
        const studentList = course.students.map(item => item.name);
        console.log("Danh sách học viên đăng ký : ", studentList.join(","));
    }
}

registerStudentToCourse(student1, course1);
registerStudentToCourse(student2, course1);
// registerStudentToCourse(student2, course2);

printCourseInfo(course1);
printCourseInfo(course2);