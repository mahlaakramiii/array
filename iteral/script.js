var fname="Omid";
let lname="Lak";
const age= 46;

// let fullinfo=fname + "\n"+ lname + "\n" + age;
// let fullinfo=`firstname: ${fname}, 
// lastname: ${lname}, 
// age: ${age}`;

let fullinfo= fname.concat(lname," ",age.toString(), " at MFT");
console.log(fullinfo);





let totalamount=220000, discount=.25;

console.log(`payment: ${totalamount -  (totalamount*discount)}`);