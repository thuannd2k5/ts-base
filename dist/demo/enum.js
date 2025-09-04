"use strict";
// nếu mình ko gán giá trị cho các ptu thì mặc định nó sẽ là số, bắt đầu từ 0 và tăng dần
// Mình có thể gán giá trị cho các ptu trong enum
var RoleEnum;
(function (RoleEnum) {
    RoleEnum[RoleEnum["USER"] = 0] = "USER";
    RoleEnum[RoleEnum["ADMIN"] = 1] = "ADMIN";
    RoleEnum[RoleEnum["SUPER_ADMIN"] = 2] = "SUPER_ADMIN";
})(RoleEnum || (RoleEnum = {}));
var RoleEnum1;
(function (RoleEnum1) {
    RoleEnum1["USER"] = "USER";
    RoleEnum1["ADMIN"] = "ADMIN";
    RoleEnum1["SUPER_ADMIN"] = "SUPERADMIN";
})(RoleEnum1 || (RoleEnum1 = {}));
const myRole1 = RoleEnum1.USER;
const myRole2 = RoleEnum.SUPER_ADMIN;
console.log(">>>> check myRole1: ", myRole1);
console.log(">>>> check myRole2: ", myRole2);
