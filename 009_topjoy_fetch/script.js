const messagebox = document.querySelector('#messagebox')
const messageButton = document.querySelector('#messageButton')
//console.log(messageBox.textContent, messageButton)
messageButton.addEventListener('click',ujUzenet)

function ujUzenet() {
    //console.log('ráklikkeltél a gombra');
    const veletlen = Math.floor(Math.random()*messages.length)
    //console.log(veletlen);
    messagebox.textContent = messages[veletlen]
}