    // loop statement
    let num= Number(prompt("enter a Numder"));
for(let i =1; i<=10 ;i++){
      document.write(num + "x" +i+ "=" + (num*i) +"<br>");
}
let sum=0; 
for( let i=1; i<=100;i++){
    sum=sum+i;
}
document.write(sum +"<br>");

for(let i=1;i<=100;i++){
    if(i % 3 === 0 &&  i % 5 === 0){
        document.writeln("fizzBuzz<b=43 6>")
    }
    else if(i % 3 === 0){
    document.write("fizz<br>");
    }
    else if(i % 5 === 0){
        document.write("buzz<br>");
    }
    else{
        document.write(i + "<br>");
    }
}