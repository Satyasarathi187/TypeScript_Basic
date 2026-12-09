"use strict";
// Object,Array,Tuple,Enum
// const person:{                    // Here we can set type for object
// firstName : string;
// age : number;
// xyz :{                 //Nested Object
//         address:string;
//     }
// }={
//     firstName:"Satya",
//     age:22,
//     xyz:{
//         address:"BBSR"
//     }
// };
// console.log(person.lastname);  //Here we got error due to TS but in jS we dont get error so it is the benefit or for this we use TS
// console.log(person);
// console.log(person.firstName);
//Array!!!
// const person:{                    
//     firstName : string;
//     age : number;
//     skills :string[];
// }={
//     firstName:"Satya",
//     age:22,
//     skills:["Java","Python"]
// };
// let favLanguage1:string[];
// favLanguage1 = ["English","Odia"];
// let favLanguage2:any[];   //use of any loose TS powerful feature 
// favLanguage2 = ["English","Odia",12,30];
// console.log(person);
// console.log(favLanguage1);
// console.log(favLanguage2);
//Tuple!!
// const person :{
//     name : string;
//     age : number;
//     skills : string[];
//     product :[number,string];  // Fixed array of two types 1-> number and 2-> string
// }={
//     name : "satya",
//     age :22,
//     skills :["Java","Python"],
//     product : [10,"HP_Laptop"],
// };
// person.product[1]=20      //Not possible because index 1 can be a string only
// person.product=[10,"HP LAPTOP","Dell"]      //Also it is giving error bcz  we set only 2 types but here we are giving 3 parameter or values
//Enum!!
var Role;
(function (Role) {
    Role[Role["AUTHOR"] = 0] = "AUTHOR";
    Role[Role["ADMIN"] = 1] = "ADMIN";
    Role[Role["USER_READ_ONLY"] = 2] = "USER_READ_ONLY";
})(Role || (Role = {}));
const person = {
    name: "satya",
    age: 22,
    skills: ["Java", "Python"],
    product: [10, "HP_Laptop"],
    role: Role.ADMIN
};
if (person.role === Role.AUTHOR) {
    console.log("Author");
}
else if (person.role === Role.ADMIN) {
    console.log("Admin");
}
else if (person.role === Role.USER_READ_ONLY) {
    console.log("User read only");
}
