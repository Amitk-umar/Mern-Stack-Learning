// const usernameInput = document.querySelector("#username");
// const paragraph = document.querySelector("p");
const form = document.querySelector("form");
// usernameInput.addEventListener('click', ()=>{
//     console.log('input clicked!')
// })
// usernameInput.addEventListener('dblclick', ()=>{
//     console.log('Double clicked!')
// })

// usernameInput.addEventListener('change',(e)=>{
//     console.log(e);
// paragraph.innerText = e.target.value
// })

// usernameInput.addEventListener('focus',(e)=>{
//     console.log(e);
// paragraph.innerText = e.target.value
// })

// usernameInput.addEventListener('blur',(e)=>{
//     console.log(e);
// paragraph.innerText = e.target.value
// })

// usernameInput.addEventListener('input',(e)=>{
//     console.log(e);
// paragraph.innerText = e.target.value
// })

// form.addEventListener('submit', (e) => {
//     e.preventDefault()
//   console.log(e);
  
// });

//Showing user details from input 
form.addEventListener('submit',showValue)

function showValue(e) {
    e.preventDefault();

    const nameValue = document.getElementById("username").value;
    const emailValue = document.getElementById("email").value; 

    document.querySelector("p").innerHTML = `
        Name: ${nameValue}<br>
        Email: ${emailValue}
    `;
}

