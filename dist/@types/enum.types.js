"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Status = exports.Role = void 0;
var Role;
(function (Role) {
    Role["CUSTOMER"] = "CUSTOMER";
    Role["ADMIN"] = "ADMIN";
    Role["WHOLESALER"] = "WHOLESALER";
})(Role || (exports.Role = Role = {}));
var Status;
(function (Status) {
    Status["PENDING"] = "PENDING";
    Status["CONFIRMED"] = "CONFIRMED";
    Status["PROCESSING"] = "PROCESSING";
    Status["SHIPPED"] = "SHIPPED";
    Status["DELIVERED"] = "DELIVERED";
    Status["CANCELLED"] = "CANCELLED";
})(Status || (exports.Status = Status = {}));
