const messagebox = document.querySelector('#messagebox')
const messageButton = document.querySelector('#messageButton')
//console.log(messageBox.textContent, messageButton)

window.addEventListener('DOMContentLoaded', uzikBetoltese)
messageButton.addEventListener('click',ujUzenet)

function ujUzenet() {
    //console.log('ráklikkeltél a gombra');
    const veletlen = Math.floor(Math.random()*messages.length)
    //console.log(veletlen);
    messagebox.textContent = messages[veletlen]
}

async function uzikBetoltese(){
    //console.log('ez egy aszinkron függvény');
    try {
        const res = await fetch('./uzik.csv')
        //console.log(res)
        const messages = await res.text()
        console.log(messages)
    } catch (error) {
        
    }
}