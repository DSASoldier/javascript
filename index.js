// const arr = [1,5,3,0,9,7,8,9];
// let maxi = -1,secondMaxi=-1;
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>maxi){
//         secondMaxi=maxi;
//         maxi=arr[i];
//     }

//     if(arr[i]>secondMaxi && arr[i]<maxi){
//         secondMaxi=arr[i]; 
//     }

// }

// console.log("second largest element is: ",secondMaxi);
// const obj={
//     a:10,
//     b:10,
//     c:20
// }

// setTimeout(()=>{

//     console.log("set time out is called");
//     setInterval(()=>{
//         console.log("setinterval is called");
//     },2000)
// },1000)

// setTimeout(()=>{
//     console.log("set time out is called");
// },2000)

// setInterval(()=>{
//     console.log("set time interval is called");
// },1000)


// function*generator(){
//     yield 1;
//     yield 2
//     yield 3;

//     return "done";
// }

// let funcCall = generator();

// console.log(funcCall.next())
// console.log(funcCall.next())
// console.log(funcCall.next())
// console.log(funcCall.return())

// function func(){
//     console.log("this is awesome",this.name);
// }

// const obj = {
//     name:"sudeep"   
// }

// const func2 = func.bind(obj)

// func2();

// function parent(){
//     let name="sudeep";

//      function child(){

//         var lastName="Chatterjee";

//         console.log(name);
//     }

//     child();

//     console.log(lastName)

// }
// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
// function solve(arr){
    
//     const ans=[];
    
//     for(let i=0;i<arr.length;i++){
        
        
//         if(typeof(arr[i])=="object"){
//             let a = solve(arr[i]);
            
//             for(let j=0;j<a.length;j++){
//                 ans.push(a[j]);
//             }
//         }
//         else{
//             ans.push(arr[i]);
//         }
//     }
    
//     return ans;
// }

// const arr = [
//     [[[2,3,[4]]]],    
//     [5],
//     [6]
// ];

// const b = solve(arr);

// console.log(b);

// function*func(){
    
//     yield 1;
//     yield 2;
    
//     return "done"
// }

// const a = func();

// console.log(a.next());
// console.log(a.next());
// console.log(a.next());

// const promise = Promise((resolve,reject)=>{
    
//     const a = true;
    
//     if(a) resolve(a);
//     else{
//         reject(a);
//         return new Error("404 error");
//     }
// })

// let arr=[];

// function push_back(num){

// arr[arr.length] = num;

// }

// push_back(1);
// push_back(2);
// push_back(3);

// console.log(arr);

// const obj = {
//     a:10,
//     b:20,
//     c:30
// }

// console.log(obj.a);
// console.log(obj['a']);