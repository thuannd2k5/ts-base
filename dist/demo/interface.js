"use strict";
const user = {
    name: "Peter",
    age: 25,
    language: "vn",
    sayHi: () => console.log("i am user")
};
user.sayHi();
// user.language = "en"; // lỗi vì language là readonly chỉ đọc ko được phép sửa đổi
const user1 = {
    name: "admin",
    age: 25,
    address: "HCM",
    language: "vn",
    sayHi: () => console.log("i am user1")
};
user1.sayHi();
const employee = {
    name: "employee",
    age: 20,
    salary: 30,
};
