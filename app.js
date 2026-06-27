let teams=[
    {
        name:"Saint Lucia King",
        leage:"CPL",
        image:"./assets/cpl-1.jpeg"
    },
    {
        name:"ST Lucia Zouks",
        leage:"CPL",
        image:"./assets/cpl-2.jpeg"
    },
    {
        name:"Trinbago Knights Riders",
        leage:"CPL",
        image:"./assets/cpl-3.jpeg"
    },
    {
        name:"RCB",
        leage:"IPL",
        image:"./assets/rcb-1.jpeg"
    },
    {
        name:"Chenai Super Kinds",
        leage:"IPL",
        image:"./assets/ipl-2.jpeg"
    },{
        name:"MI",
        leage:"IPL",
        image:"./assets/ipl-3.jpeg"
    },
    {
        name:"Karchi Kings",
        leage:"PSL",
        image:"./assets/psl-1.jpeg"
    },
    {
        name:"Multan Sultan",
        leage:"PSL",
        image:"./assets/psl-2.jpeg"
    },
    {
        name:"Peshawer Zalmi",
        leage:"PSL",
        image:"./assets/psl-3.jpeg"
    },
];

let domDiv=document.getElementById("dom-div")
function teamsCards(name) {
    domDiv.innerText=""
    for (let index = 0; index < teams.length; index++) {
        if (teams[index].leage==name || name=="All") {
            let parentdiv=document.createElement("div")
            let img = document.createElement("img")
            img.setAttribute("src",teams[index].image)
            let h1 = document.createElement('h1')
            h1.innerText=teams[index].name
    
            parentdiv.appendChild(img)
            parentdiv.appendChild(h1)
            domDiv.appendChild(parentdiv)
        }
    }
}
teamsCards("All");

let buttonDiv= document.getElementById("button-div")
let btns=["All","CPL","IPL","PSL"]
for (let index = 0; index < btns.length; index++) {
    let button = document.createElement("button")
    button.innerText=btns[index]
    button.setAttribute("onclick",`teamsCards('${btns[index]}')`)
    buttonDiv.appendChild(button)
}