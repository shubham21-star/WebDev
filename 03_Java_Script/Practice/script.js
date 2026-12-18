






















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

let arr1 = [1,2,3,4,5,6,7,8]
let newArr1 = arr1.filter((elem, idx) =>{
    if (elem % 2 == 0){
        return elem
    }
})

console.log(newArr1);




