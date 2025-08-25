console.log("1.Hi Sharda's Students");//synchronous code
setTimeout(()=>
console.log("3.Thanks for joining us"),0);//executes last
Promise.resolve().then(()=>console.log("2. How are you"));//Microtasks run before the next phase
console.log("4.Will see you soon");//synchronous code

