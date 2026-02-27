let left_card = document.querySelector('#left')
let center_card = document.querySelector('#center')
let right_card = document.querySelector('#right')

function setActive(cardID){

    left_card.classList.remove('active')
    center_card.classList.remove('active')
    right_card.classList.remove('active')

    if (cardID == 'left'){
        left_card.classList.add('active')
    }
    if (cardID == 'center'){
        center_card.classList.add('active')
    }
    if (cardID == 'right'){
        right_card.classList.add('active')
    }
}

left_card.addEventListener('mouseenter', function(){setActive('left')})
center_card.addEventListener('mouseenter', function(){setActive('center')})
right_card.addEventListener('mouseenter', function(){setActive('right')})