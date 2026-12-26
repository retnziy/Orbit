function cal(){
var  name= document.getElementById("name").value;
var  email= document.getElementById("email").value;
var  phone= document.getElementById("phone").value;
var  date= document.getElementById("date").value;
var packageValue= document.getElementById("package").value;
var passengers= document.getElementById("passengers").value;
document.getElementById("error").innerHTML = "";
document.getElementById("summary").value = "";
if(name=="" || email=="" || phone=="" || date=="" || packageValue=="" || passengers==""){
    document.getElementById("error").innerHTML="Please fill all the fields";
    return;     
}
if(passengers<1){
    document.getElementById("error").innerHTML="Number of passengers must be at least 1 ";
    return;         
}
if(phone<0){
    document.getElementById("error").innerHTML="Phone number cannot be negative";
    return;         
}
if(phone.length!=10){
    document.getElementById("error").innerHTML="Phone number must be 10 digits";
    return;         
}
if(!email.includes("@") || !email.includes(".")){
    document.getElementById("error").innerHTML="Please enter a valid email address";
    return;         
}
var price;
if(packageValue=="Earth"){
price=95000;
}
else if(packageValue=="Moon"){
price=250000;
}
else if(packageValue=="Mars"){
price=1200000;
}
var total;
total=price*passengers; 

document.getElementById("summary").value =
    "Booking Summary:\n" +
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Phone: " + phone + "\n" +
    "Date: " + date + "\n" +
    "Package: " + packageValue + "\n" +
    "Number of Passengers: " + passengers + "\n" +
    "Price per Passenger: $" + price + "\n" +
    "Total Price: $" + total;
  
  }

