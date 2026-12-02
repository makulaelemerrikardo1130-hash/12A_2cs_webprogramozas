const messageBox = document.querySelector('#messageBox')
const messageButton = document.querySelector('#messageButton')
//console.log(messageBox, messageButton)

window.addEventListener('DOMContentLoaded', uzikBetoltese)
messageButton.addEventListener('click', ujUzenet)

function ujUzenet() {
    //const veletlen = Math.floor(Math.random() * 10)
    const veletlen = Math.floor(Math.random() * messages.length)
    //console.log(veletlen)
    messageBox.textContent = messages[veletlen]
}

async function uzikBetoltese() {
    //console.log('ez egy aszinkron függvény')
    try {
        const res = await fetch('./uzik.csv')
        //console.log(res)
        const messages = await res.text()
        console.log(messages)
    } catch (error) {
        console.log(err)
    }
}