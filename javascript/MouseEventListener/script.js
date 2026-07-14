// function sayhii() {
//     console.log(`Hii everyone here`)
// }

const addCardButton= document.querySelector('.addcard')
const removeCardButton = document.querySelector('.removecard')
const container = document.querySelector('.container')


let count = 1

// // Add Cards
// addCardButton.addEventListener('click', function () {

//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })



// addCardButton.addEventListener( 'mouseup', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })


// addCardButton.addEventListener( 'mousedown', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// addCardButton.addEventListener('mouseleave', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// addCardButton.addEventListener('mousemove', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// addCardButton.addEventListener('mouseout', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// addCardButton.addEventListener('mouseover', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// addCardButton.addEventListener('mouseenter', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// addCardButton.addEventListener('wheel', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// document.addEventListener('scroll', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })


//Touch event works only on mobile device
// document.addEventListener('touchstart', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// document.addEventListener('touchend', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })

// document.addEventListener('drag', (e)=> {
// console.log(e)
//     const nextCard = document.createElement('div')

//     nextCard.classList.add('card')
//     nextCard.innerText = count++
//     container.append(nextCard)
// })


addCardButton.addEventListener('pointermove', (e)=> {
console.log(e)
    const nextCard = document.createElement('div')

    nextCard.classList.add('card')
    nextCard.innerText = count++
    container.append(nextCard)
})

















// // Remove Cards
// removeCardButton.addEventListener('click', function () {

//     const cards = document.querySelectorAll('.card')

//     // Prevent removing + and - buttons
//     if (cards.length > 2) {
//         cards[cards.length-1].remove()
//         count--
//     }
// })