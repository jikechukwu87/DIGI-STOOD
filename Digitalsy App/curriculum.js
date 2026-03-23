
const middleBasicButton = document.getElementById("middle-basic-button");
const upperBasicButton = document.getElementById("upper-basic-button");
const seniorSecondaryButton = document.getElementById("senior-secondary-button");
const upperBasic = document.getElementById("upper-basic");
const middleBasic = document.getElementById("middle-basic-menu");
const seniorSecondary = document.getElementById("senior-secondary");
const middleBasicCloseButton = document.getElementById("middle-basic-close-button");
const upperBasicCloseButton = document.getElementById("upper-basic-close-button");
const seniorSecondaryCloseButton = document.getElementById("senior-secondary-close-button");
const basic4Button = document.getElementById("basic4-button");
const basic5Button = document.getElementById("basic5-button");
const basic6Button = document.getElementById("basic6-button");
const basic4Annual = document.getElementById("basic4-annual");
const basic5Annual = document.getElementById("basic5-annual");
const basic6Annual = document.getElementById("basic6-annual");
const js1Button = document.getElementById("js1-button");
const js2Button = document.getElementById("js2-button");
const js3Button = document.getElementById("js3-button");
const js1Annual = document.getElementById("js1-annual");
const js2Annual = document.getElementById("js2-annual");
const js3Annual = document.getElementById("js3-annual");
const ss1Button = document.getElementById("ss1-button");
const ss2Button = document.getElementById("ss2-button");
const ss3Button = document.getElementById("ss3-button");
const ss1Annual = document.getElementById("ss1-Annual");
const ss2Annual = document.getElementById("ss2-Annual");
const ss3Annual = document.getElementById("ss3-Annual");


middleBasicButton.addEventListener("click",()=>{
    middleBasic.classList.remove("hidden");
    
});

middleBasicCloseButton.addEventListener("click",()=>{
    middleBasic.classList.add("hidden")
});


upperBasicButton.addEventListener("click",()=>{
    upperBasic.classList.remove("hidden")
});

upperBasicCloseButton.addEventListener("click",()=>{
    upperBasic.classList.add("hidden")
});

seniorSecondaryButton.addEventListener("click",()=>{
    seniorSecondary.classList.remove("hidden")
});

seniorSecondaryCloseButton.addEventListener("click",()=>{
    seniorSecondary.classList.add("hidden")
});


basic4Button.addEventListener("click",()=>{
    basic4Annual.classList.toggle("hidden")
});

basic5Button.addEventListener("click",()=>{
    basic5Annual.classList.toggle("hidden")
});

basic6Button.addEventListener("click",()=>{
    basic6Annual.classList.toggle("hidden")
});

js1Button.addEventListener("click",()=>{
    js1Annual.classList.toggle("hidden")
});

js2Button.addEventListener("click",()=>{
    js2Annual.classList.toggle("hidden")
});

js3Button.addEventListener("click",()=>{
 js3Annual.classList.toggle("hidden")
});

ss1Button.addEventListener("click",()=>{
    ss1Annual.classList.toggle("hidden")
});

ss2Button.addEventListener("click",()=>{
    ss2Annual.classList.toggle("hidden")
});

ss3Button.addEventListener("click",()=>{
    ss3Annual.classList.toggle("hidden")
});
// basic 4 termly
const basic4FirstTermButton = document.getElementById("basic4-first-term-button");
const basic4SecondTermButton = document.getElementById("basic4-second-term-button");
const basic4ThirdTermButton = document.getElementById("basic4-third-term-button");
const basic4SummerButton = document.getElementById("basic4-summer-button");
const basic4FirstTermWeeks = document.getElementById("basic4-first-term-weeks");
const basic4SecondTermWeeks = document.getElementById("basic4-second-term-weeks");
const basic4ThirdTermWeeks = document.getElementById("basic4-third-term-weeks");
const basic4SummerWeeks = document.getElementById("basic4-summer-weeks");

basic4FirstTermButton.addEventListener("click",()=>{
    basic4FirstTermWeeks.classList.toggle("hidden")
});

basic4SecondTermButton.addEventListener("click",()=>{
    basic4SecondTermWeeks.classList.toggle("hidden")
});

basic4ThirdTermButton.addEventListener("click",()=>{
    basic4ThirdTermWeeks.classList.toggle("hidden")
});

basic4SummerButton.addEventListener("click",()=>{
    basic4SummerWeeks.classList.toggle("hidden")
});

// basic 5 termly

const basic5FirstTermButton = document.getElementById("basic5-first-term-button");
const basic5SecondTermButton = document.getElementById("basic5-second-term-button");
const basic5ThirdTermButton = document.getElementById("basic5-third-term-button");
const basic5SummerButton = document.getElementById("basic5-summer-button");
const basic5FirstTermWeeks = document.getElementById("basic5-first-term-weeks");
const basic5SecondTermWeeks = document.getElementById("basic5-second-term-weeks");
const basic5ThirdTermWeeks = document.getElementById("basic5-third-term-weeks");
const basic5SummerWeeks = document.getElementById("basic5-summer-weeks");

basic5FirstTermButton.addEventListener("click",()=>{
    basic5FirstTermWeeks.classList.toggle("hidden")
});

basic5SecondTermButton.addEventListener("click",()=>{
    basic5SecondTermWeeks.classList.toggle("hidden")
});


basic5ThirdTermButton.addEventListener("click",()=>{
    basic5ThirdTermWeeks.classList.toggle("hidden")
});

basic5SummerButton.addEventListener("click",()=>{
    basic5SummerWeeks.classList.toggle("hidden")
});

//basic 6 termly 

const basic6FirstTermButton = document.getElementById("basic6-first-term-button");
const basic6SecondTermButton = document.getElementById("basic6-second-term-button");
const basic6ThirdTermButton = document.getElementById("basic6-third-term-button");
const basic6SummerButton = document.getElementById("basic6-summer-button");
const basic6FirstTermWeeks = document.getElementById("basic6-first-term-weeks");
const basic6SecondTermWeeks = document.getElementById("basic6-second-term-weeks");
const basic6ThirdTermWeeks = document.getElementById("basic6-third-term-weeks");
const basic6SummerWeeks = document.getElementById("basic6-summer-weeks");

basic6FirstTermButton.addEventListener("click",()=>{
    basic6FirstTermWeeks.classList.toggle("hidden")
});

basic6SecondTermButton.addEventListener("click",()=>{
    basic6SecondTermWeeks.classList.toggle("hidden")
});

basic6ThirdTermButton.addEventListener("click",()=>{
    basic6ThirdTermWeeks.classList.toggle("hidden")
});

basic6SummerButton.addEventListener("click",()=>{
    basic6SummerWeeks.classList.toggle("hidden")
});


//upper basic 

const js1FirstTermButton = document.getElementById("js1-first-term-button");
const js1FirstTermWeeks = document.getElementById("js1annual-first-term-weeks");


js1FirstTermButton.addEventListener("click",()=>{
    js1FirstTermWeeks.classList.toggle("hidden")
});