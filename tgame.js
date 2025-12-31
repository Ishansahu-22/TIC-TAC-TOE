///hello everyone ishan here its my just a simple project to learn js i know its not efficient coding but i have tried my best to make this game and learn something new about js
//it took me almost a month to find its concept 



let a = document.querySelectorAll('.hell');
let present_player = "X";
let print=' ';

a.forEach(hell => {
    hell.addEventListener("click", () => {
        if (hell.innerText === "") {
            hell.innerText = present_player;
            present_player = present_player === 'X' ? 'O' : 'X';
             print = hell.innerText;
        }
    });
});
let game=document.querySelector("#game");
function gam(){
    game.style.display='none'; //got a way to change style using js
}


let c = document.getElementById("restart");
c.addEventListener("click", () => {
    a.forEach(hell => {
        hell.innerText = "";   
    document.querySelector("#msg").style.display = "none";
})});



//need to learn more about function to make it shorter
let one   = document.querySelector('#one');
let two   = document.querySelector('#two');
let three = document.querySelector('#three');
let four  = document.querySelector('#four');
let five  = document.querySelector('#five');
let six   = document.querySelector('#six');
let seven = document.querySelector('#seven');
let eight = document.querySelector('#eight');
let nine  = document.querySelector('#nine');


one.addEventListener("click", () => {
    let o = one.innerText.trim();
    let t = two.innerText.trim();
    let th = three.innerText.trim();
    let f = four.innerText.trim();
    let fi = five.innerText.trim();
    let se = seven.innerText.trim();
    let n = nine.innerText.trim();

    if (o !== '' && o === t && t === th) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print; 
        xc.style.display = "block"; 
    }
    if (o !== '' && o === fi && fi === n) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (o !== '' && o === f && f === se) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
});


two.addEventListener("click", () => {
    let o = one.innerText.trim();
    let t = two.innerText.trim();
    let th = three.innerText.trim();
    let fi = five.innerText.trim();
    let e = eight.innerText.trim();

    if (t !== '' && o === t && t === th) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (t !== '' && t === fi && fi === e) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (th !== '' && th === si && si === n) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (th !== '' && th === fi && fi === se) {
        let xc = document.querySelector("#msg");
      xc.innerText = "Winner:"+print;
        xc.style.display = "block";
        gam();
    }
});

three.addEventListener('click', () => {
    let th = three.innerText.trim();
    let t  = two.innerText.trim();
    let o  = one.innerText.trim();
    let f  = five.innerText.trim();
    let se = seven.innerText.trim();
    let si = six.innerText.trim();
    let n  = nine.innerText.trim();

    
    if (th !== '' && o === t && t === th) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:" + print;
        xc.style.display = "block";
    }

    
    if (th !== '' && th === si && si === n) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:" + print;
        xc.style.display = "block";
    }

    if (th !== '' && th === f && f === se) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:" + print;
        xc.style.display = "block";
    }
});


four.addEventListener("click", () => {
    let o = one.innerText.trim();
    let f = four.innerText.trim();
    let se = seven.innerText.trim();
    let fi = five.innerText.trim();
    let si = six.innerText.trim();

    if (f !== '' && o === f && f === se) {
        let xc = document.querySelector("#msg");
          xc.innerText = "Winner:"+print;
        
        
        
        
        
        xc.style.display = "block";
    }
    if (f !== '' && f === fi && fi === si) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
});

five.addEventListener("click", () => {
    let o = one.innerText.trim();
    let t = two.innerText.trim();
    let th = three.innerText.trim();
    let f = four.innerText.trim();
    let fi = five.innerText.trim();
    let si = six.innerText.trim();
    let se = seven.innerText.trim();
    let e = eight.innerText.trim();
    let n = nine.innerText.trim();

    if (fi !== '' && o === fi && fi === n) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (fi !== '' && f === fi && fi === si) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (fi !== '' && th === fi && fi === se) {
        let xc = document.querySelector("#msg");
       xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (fi !== '' && t === fi && fi === e) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
});


six.addEventListener("click", () => {
    let f = four.innerText.trim();
    let fi = five.innerText.trim();
    let si = six.innerText.trim();
    let th = three.innerText.trim();
    let n = nine.innerText.trim();

    if (si !== '' && f === fi && fi === si) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (si !== '' && th === si && si === n) {
        let xc = document.querySelector("#msg");
       xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
});


seven.addEventListener("click", () => {
    let o = one.innerText.trim();
    let f = four.innerText.trim();
    let se = seven.innerText.trim();
    let e = eight.innerText.trim();
    let n = nine.innerText.trim();
    let th = three.innerText.trim();
    let fi = five.innerText.trim();

    if (se !== '' && o === f && f === se) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (se !== '' && se === e && e === n) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (se !== '' && th === fi && fi === se) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
});


eight.addEventListener("click", () => {
    let t = two.innerText.trim();
    let fi = five.innerText.trim();
    let e = eight.innerText.trim();
    let se = seven.innerText.trim();
    let n = nine.innerText.trim();

    if (e !== '' && t === fi && fi === e) {
        let xc = document.querySelector("#msg");
       xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (e !== '' && se === e && e === n) {
        let xc = document.querySelector("#msg");
       xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
});


nine.addEventListener("click", () => {
    let o = one.innerText.trim();
    let fi = five.innerText.trim();
    let n = nine.innerText.trim();
    let th = three.innerText.trim();
    let si = six.innerText.trim();
    let se = seven.innerText.trim();
    let e = eight.innerText.trim();

    if (n !== '' && o === fi && fi === n) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (n !== '' && th === si && si === n) {
        let xc = document.querySelector("#msg");
        xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
    if (n !== '' && se === e && e === n) {
        let xc = document.querySelector("#msg");
       xc.innerText = "Winner:"+print;
        xc.style.display = "block";
    }
});
