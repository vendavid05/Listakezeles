/*<div class="card col-lg-4">
          <img class="card-img-top" src="blank.jpg" alt="Card image" />
          <div class="card-body">
            <h4 class="card-title">Fajnev</h4>
            <p class="card-text">átlagos élettartam : atlageletkor</p>
            <p class="card-text">erdekessegek</p>
          </div>
        </div> 
        <div class="card col-lg-4">
          <img class="card-img-top" src="blank.jpg" alt="Card image" />
          <div class="card-body">
            <h4 class="card-title">Fajnev</h4>
            <p class="card-text">átlagos élettartam : atlageletkor</p>
            <p class="card-text">erdekessegek</p>
          </div>
        </div>
        <div class="card col-lg-4">
          <img class="card-img-top" src="blank.jpg" alt="Card image" />
          <div class="card-body">
            <h4 class="card-title">Fajnev</h4>
            <p class="card-text">átlagos élettartam : atlageletkor</p>
            <p class="card-text">erdekessegek</p>
          </div>
        </div>*/


export function megjelenit(articleELEM,adat={fajnev,tipus,atlageletkor,erdekesseg}){
    const articleELEM=document.querySelector("article")
    let kod=`
    <div class="card col-lg-4">
          <img class="card-img-top" src="${adat.kep}blank.jpg" alt="${adat.fajnev}" />
          <div class="card-body">
            <h4 class="card-title">${adat.fajnev}</h4>
            <p class="card-text">átlagos élettartam : ${adat.atlageletkor}</p>
            <p class="card-text">${adat.erdekesseg}</p>
          </div>
        </div>
        `

    articleELEM.innerHTML+=kod
    
}

