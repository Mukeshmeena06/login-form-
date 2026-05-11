function Submitform(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    if (email === "" || password === "") {

        alert("Fill all fields");

    }
   else{

   alert("Login successful");
   }

}
let names =[" mukesh" , "rohit" , "aman" , "raj," ]
for( let i= 0 ; i < names.length;i++)
{
    console.log(names[i]);
}
