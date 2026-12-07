function ValidateLogin(){
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;
    if (username==="student" && password==="pass123"){
        document.getElementById("message").innerHTML="Login Success. Welcome!!";
        document.getElementById("message").style.color="green";
    }
    else{
        document.getElementById("message").innerHTML="Login Id or Password is INCORRECT!!!";
        document.getElementById("message").style.color="red";
    }
    return false;
    

}