//-------------------------------------------------------------------------------------////----------------------------------- Form Submit -------------------------------------//
const webapp_URL = "https://script.google.com/macros/s/AKfycbwVHfiqNJMQQwfNnxZIJJYkqJcRQsO3x0Z5Vs8KpGnyTLzh4mvTH7ZeRkIyUHXwjw2A/exec";

const form = document.getElementById("form");
const names = document.getElementById("name");
const email = document.getElementById("email");
const numberCode = document.getElementById("numberCode");
const phoneNumber = document.getElementById("phoneNumber");
const message = document.getElementById("message");
const messagecall = document.getElementById("messagecall");
const submitBtn = form.querySelector("button[type='submit']");

//submit event 
form.addEventListener("submit", function(e){
    e.preventDefault();
    
    //variable and input value 
    const nameValue = names.value.trim();
    const emailValue = email.value.trim();
    const phoneNumberValue = phoneNumber.value.trim();
    const numberCodeValue = numberCode.value.trim();
    const messageValue = message.value.trim();

    //Name validition 
    if(nameValue === ""){
        messagecall.innerText = "Name is required.";
        messagecall.style.color = "red";
        return;
    }else if(nameValue.length < 3){
        messagecall.innerText = "Name must be at least 3 characters long.";
        messagecall.style.color = "red";
        return;
    }else if(nameValue.length > 24){
        messagecall.innerText = "Name cannot exceed 24 characters.";
        messagecall.style.color = "red";
        return;
    }

    //Email Validition 
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(emailValue === ""){
        messagecall.innerText = "Email is required.";
        messagecall.style.color = "red";
        return;
    }else if(!emailPattern.test(emailValue)){
        messagecall.innerText = "Invalid email format.";
        messagecall.style.color = "red";
        return;
    }

    //PhoneNumbe Validiition
    if(phoneNumberValue === ""){
        messagecall.innerText = "Phone number is required.";
        messagecall.style.color = "red";
        return;
    }else if(numberCodeValue === "+880" && !/^[0-9]{10}$/.test(phoneNumberValue)){
        messagecall.innerText = "Invalid phone number. It must be exactly 10 digits.";
        messagecall.style.color = "red";
        return;
    }
    
    //message Validition
    if(messageValue.length < 20){
        messagecall.innerText = "Message must be at least 20 characters long.";
        messagecall.style.color = "red";
        return;
    }
    
    //form data object 
    const formDataParams = new URLSearchParams();
        formDataParams.append("name", nameValue);
        formDataParams.append("email", emailValue);
        formDataParams.append("numberCode", numberCodeValue);
        formDataParams.append("phoneNumber", phoneNumberValue);
        formDataParams.append("message", messageValue);
        messagecall.innerText = "Submitting...";
    
    fetch(webapp_URL, {
        method: "POST",
        body: formDataParams
    })
    
    .then(response => response.json())
    .then(data => {
        console.log("Form Submitted Successfully:", formDataParams);
        messagecall.innerText = "Form submitted successfully!";
        messagecall.style.color = "green";
        form.reset();
    })
    .catch(error => {
        console.error("error" + error);
        messagecall.innerText = "Something went wrong. Please try again.";
        messagecall.style.color = "red";
    })
    .finally(() => {
        if(submitBtn) submitBtn.disabled = false;
    })
        
});



