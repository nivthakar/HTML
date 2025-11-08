let a=5; let b=7; let c=5; let d=4; let e=7; let f=500;
		a++;
		b--;
		c*=2;
		d+=2;
		e-=2;
		f/=50;
		
	document.write(a,"<br>");
	document.write(b,"<br>");
	document.write(c,"<br>");
	document.write(d,"<br>");
	document.write(e,"<br>");
	document.write(f,"<br>");
	

let num1=parseInt(prompt("enter number one:-"));
let num2=parseInt(prompt("enter number two:-"));

document.write("Add:- ",num1+num2,"<br>");
document.write("Subtract:- ",num1-num2,"<br>");
document.write("Multiplication:- ",num1*num2,"<br>");
document.write("Div:- ",num1/num2,"<br>");
document.write("per:- ",num1%num2,"<br>");


var name=prompt("Enter your name:-");
let city=prompt("Enter your city name:-");
let age=prompt("Enter your age");


document.getElementById("demo1").innerHTML=("Your name is "+name);
document.getElementById("demo2").innerHTML=("Your city name is "+city);
document.write("Your age is ",age);
