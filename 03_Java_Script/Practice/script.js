






















// console.log(arr.includes(40))

// MAP
// let arr = [10,20,30,40,50]
// let newArr = arr.map((elem, idx, arr) =>{
//     // return elem + 5

//     if (idx === 2){
//         return elem * 10
//     }else{
//         return elem
//     }
// })

// console.log(newArr);

// Filter

// let arr1 = [1,2,3,4,5,6,7,8]
// let newArr1 = arr1.filter((elem, idx) =>{
//     if (elem % 2 == 0){
//         return elem
//     }
// })

// console.log(newArr1);

// Reduce
// let arr = [10,20,30,40,50]

//  let returnVal =   arr.reduce((prev, curr, idx) =>{
//         console.log("prev value ===>",prev, ", Index ===>", idx , "Curr val ===>", curr);

//         return prev + curr
//     })

// console.log("Last Update =>",returnVal); // 150

// For Each
// let arr = [1,2,4,3,5,6,78,9]

// let returnVal = arr.forEach((elem, idx) =>{
//     console.log(idx , "==>", elem);

//     return elem
// })

// console.log("Last Update =>",returnVal); 

// Object
let person = {
    name : "Deep",
    age : "18",
    "gf name"  : "Annu",
    address : {
        city : "Bhopal",
        state : "MP",
        pin_code : 444809
    }
}

console.log(person)
console.log(person.name)
console.log(person["gf name"])

person.age = 19
person["last name"] = "sharma"

console.log(person.age)
console.log(person["last name"])


