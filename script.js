// Input Field - bill , custom tip , number  of people
const billamount = document.querySelector('#amount');
const customtip = document.querySelector('#custtip');
const nopeople = document.querySelector('#npeople');

// Selected tip & class
const tipbutton = document.querySelectorAll('.tipbutton')
const zero = document.querySelector('#zero');
const five = document.querySelector('#five');
const ten = document.querySelector('#ten');
const fifteen = document.querySelector('#fifteen');
const twentyfive = document.querySelector('#twentyfive');
const fifty = document.querySelector('#fifty');

// span - calculated - tip amount , full total  , splitbill
const tipamount = document.querySelector('#tipamount');
const fulltotal = document.querySelector('#fulltotal');
const splitbill = document.querySelector('#splitbill');

// button - generate bill , reset
const generatebill = document.querySelector('#inpbtn');
const reset = document.querySelector('#reset');

// javascript variable
const custtip = document.querySelector('#tipbtn');
let tipvalu = 0;


generatebill.addEventListener('click' , ()=>{
    const billamt = parseInt(billamount.value);
    const eachper = parseInt(nopeople.value);

    let tiptip = (billamt * tipvalu)/100;

    tipamount.innerText = `₹ ${tiptip}`;
    fulltotal.innerText = `₹ ${billamt + tiptip}`;
    splitbill.innerText = `₹${(billamt + tiptip)/eachper}`;

    reset.disabled = false;


})

custtip.addEventListener('click' , (e)=>{
    if(e.target !== custtip){
        [...custtip.children].forEach((tipchild) => tipchild.classList.remove('selected'));
        e.target.classList.add('selected');
        tipvalu = parseInt(e.target.innerText);
        customtip.value = ""
        
    }
})

customtip.addEventListener('input' , (e)=>{
    [...custtip.children].forEach((tipchild) => tipchild.classList.remove('selected'));
    tipvalu =  parseInt(e.target.value);
})

reset.addEventListener('click' , ()=>{
    billamount.value = "";
    customtip.value = "";
    nopeople.value = "";

    tiptip = 0;

    tipamount.innerText = "";
    fulltotal.innerText = "";
    splitbill.innerText = "";
    [...custtip.children].forEach((tipchild) => tipchild.classList.remove('selected'));
    reset.disabled = true;
    generatebill.disabled = true;
    [...custtip.children].forEach((tipchild) => tipchild.disabled = true);

})



billamount.addEventListener('input' , (e)=>{
    if(billamount.value){
        customtip.disabled = false;
        nopeople.disabled = false;
         [...custtip.children].forEach((tipchild) => tipchild.disabled = false);

    }
    else{
        customtip.disabled = true;
        nopeople.disabled = true;
         [...custtip.children].forEach((tipchild) => tipchild.disabled = true);

    }
})

customtip,nopeople.addEventListener('input' , ()=>{
    if((customtip.value && nopeople.value) || (custtip.innerText && nopeople.value)){
        generatebill.disabled = false
    }
})

