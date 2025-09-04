
// nếu mình ko gán giá trị cho các ptu thì mặc định nó sẽ là số, bắt đầu từ 0 và tăng dần
// Mình có thể gán giá trị cho các ptu trong enum
enum RoleEnum {
    USER,
    ADMIN,
    SUPER_ADMIN
}
enum RoleEnum1 {
    USER = "USER",
    ADMIN = "ADMIN",
    SUPER_ADMIN = "SUPERADMIN"
}
const myRole1: RoleEnum1 = RoleEnum1.USER;

const myRole2: RoleEnum = RoleEnum.SUPER_ADMIN;

console.log(">>>> check myRole1: ", myRole1);
console.log(">>>> check myRole2: ", myRole2);





