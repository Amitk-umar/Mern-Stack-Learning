const green = document.querySelector('.green')
const yellow = document.querySelector('.yellow')
const orange = document.querySelector('.orange')






window.addEventListener('click', (e)=>{
    console.log('6. window event triggered')
},{capture:true})

document.addEventListener('click', (e)=>{
    console.log('5. document event triggered')
},{capture:true})
document.body.addEventListener('click', (e)=>{
    e.stopPropagation()
    console.log('4. body event triggered')
},{capture:true})
green.addEventListener('click', (e)=>{
    console.log('3. green event triggered')
},{capture:true})
yellow.addEventListener('click', (e)=>{
    console.log('2. yellow event triggered')
},{capture:true})

orange.addEventListener('click', (e)=>{
    console.log('1. orange event triggered')
},{capture:true})



// orange.addEventListener('click', (e)=>{
//     console.log('1. orange event triggered')
// },{capture:true,once:true})


