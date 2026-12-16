// 3. Keresd meg a színválasztót, a hat díszhelyet, a fát és a kapcsolót.
const szin = document.querySelector('#szin')
const kapcsolo = document.querySelector('#kapcsolo')
const fa = document.querySelector('#fa')

const helyek = document.querySelectorAll('.hely')


// 4. Minden díszhelyhez rendelj kattintási eseménykezelőt.
helyek.forEach((hely) => {
    hely.addEventListener('click', () => {
       hely.style.background = szin.value 
       hely.classList.add('disz')
    })
}) 

// 5. Kattintásra kapcsold át a fényfüzért, és frissítsd a gomb feliratát.
kapcsolo.addEventListener('click', () => {
    const vilagit = fa.classList.toggle('vilagit')      

    if(vilagit){
        kapcsolo.textContent = 'Fényfüzér kikapcsolása'
    }else{
        kapcsolo.textContent = 'Fényfüzér bekapcsolása'
    }
})
