document.addEventListener("DOMContentLoaded", () => {

    const generatebutton = document.querySelector(".button");
    const input = document.querySelector("input");
    const showpasswordcontainer = document.querySelector(".showpasswordcontainer");
    const optionbutton = document.querySelectorAll(".optionbutton")

    const strongpasswordchar = "qwertyuiopasdfghjklzxcvbnm1233445678903543455634[]';./=-!@#$$%^&*()|`";
    const weakpasswordchar = "1234567890";
    const normalchar = "qwertyuiopasdfghjklzxcvbnm1234567890";
    let selectedchar = normalchar;
    
    optionbutton.forEach(button => {
        button.addEventListener("click", () => {
            
            if (button.textContent === "weak") {
                selectedchar = weakpasswordchar;
            }
            else if (button.textContent === "medium") {
                selectedchar = normalchar;
            }
            else if (button.textContent === "strong") {
                selectedchar = strongpasswordchar;
            }
        })
    });
    
    generatebutton.addEventListener("click", () => {
        let password = "";
        const length = parseInt(input.value);
        
        if (length > 0) {

            for (let i = 0; i < length; i++) {
                const randomnumber = Math.floor(Math.random() * selectedchar.length)
                password += selectedchar[randomnumber]
            }
            showpasswordcontainer.textContent = password;
        }
        else {
            showpasswordcontainer.textContent = "enter the valid length";
        }
    })

})