import { kartyakMegjelenit } from "./kartyak";

function rendezesek(){
    const buttonElEM=document.querySelectorAll(".rendezes button")

    buttonElEM.forEach(function(button) {
        button.addEventListener("click",function (event) {
            console.log(event.target.id);
            switch (event.target.id){
                case "kor_no":
                    lista.sort(function(a,b){

                    return a.atlageletkor-b.atlageletkor

                    });
                    console.log(lista)
                    kartyakMegjelenit(lista)
                    break;
                
                default:
                    kartyakMegjelenit(lista)
                    break;
                    case "kor_csokk":
                    lista.sort(function(a,b){

                    return b.atlageletkor-a.atlageletkor

                    });
                    kartyakMegjelenit(lista)
                case "nev_no":
                    lista.sort(function(a,b){
                    return a.fajnev>b.fajnev? 1 : -1;
                    
            });
        }   
    });
    });
}


export function szuresek(lista){

    const szuresGombELEMEK=document.querySelectorALL(".szures gomb")

    
    
    szuresGombELEMEK.forEach(function(button){

        button.addEventListener("click",function(event){
            console.log(event.target.innerText)
            let szurt=event.target.innerText

            const szurtLista=lista.filter(function(a){
                return a.tipus===szurt

            })

            console.log(szurtLista)
        })



    })
}