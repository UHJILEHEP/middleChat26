const socket = io()

const form = document.getElementById('form')
const input = document.getElementById('userInput')
const messages = document.getElementById('messages')

form.addEventListener('submit', (e)=>{
    e.preventDefault()
    if(input.value){
        socket.emit('new_message', input.value)
        input.value = ''
    }
})

socket.on('message', (message)=>{
    console.log(message)
    let newitem = document.createElement('li')
    newitem.textContent = message
    messages.appendChild(newitem)
    window.scrollTo(0, document.body.scrollHeight)
})

function changeNickname(){
    let newNickname = prompt('Choose your nickname')
    if(newNickname) socket.emit('set_nickname', newNickname)
}

changeNickname()