

interface IPerson {
    name: string,
    age: number,
    address?: string,
    readonly language: string,
    sayHi: () => void
}

const user: IPerson = {
    name: "Peter",
    age: 25,
    language: "vn",
    sayHi: () => console.log("i am user")
}
user.sayHi();


// user.language = "en"; // lỗi vì language là readonly chỉ đọc ko được phép sửa đổi
const user1: IPerson = {
    name: "admin",
    age: 25,
    address: "HCM",
    language: "vn",
    sayHi: () => console.log("i am user1")
}
user1.sayHi();

//để mở rộng được interface thì sử dụng từ khóa extends
interface IPeople {
    name: string
}
interface IPeople {
    age: number
}
interface IEmployee extends IPeople {
    salary: number
}

const employee: IEmployee = {
    name: "employee",
    age: 20,
    salary: 30,
}