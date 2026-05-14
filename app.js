async function fetchPokemon(){

    try{
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)

        if (!response.ok){
            throw new Error("Can't fetch");
        }

        const data = await response.json();
        console.log(data);

        const searchBar = document.getElementById("search");
        const searchButton = document.getElementById("buttonDiv");
        const dexDiv = document.getElementById("dex");
        const resetDiv = document.getElementById("resetDiv");
        searchBar.style.display = "none";
        searchButton.style.display = "none";
        dexDiv.style.display = "block";
        resetDiv.style.display = "flex";

        const name = data.species.name;
        const nameElement = document.getElementById("nameDisplay");
        nameElement.innerText=name.charAt(0).toUpperCase() + name.slice(1);;
        const image = data.sprites.front_shiny;
        const imageElement = document.getElementById("pokemonImg");
        imageElement.src = image;
        imageElement.display = "block";

        let type = "";

        for(let i = 0 ; i<data.types.length ; i++){
            if (i==0) {
                type += data.types[i].type.name;
                continue;
            }
            type += ", " + data.types[i].type.name;
        }
        console.log(type);
        const hpVal = data.stats[0].base_stat;

        const attackVal = data.stats[1].base_stat;

        const defenseVal = data.stats[2].base_stat;

        const special_attackVal = data.stats[3].base_stat;

        const speical_defenseVal = data.stats[4].base_stat;

        const speedVal = data.stats[5].base_stat;
    
        const typeElement = document.getElementById("type");
        typeElement.innerText=`Type : ${type}`;

        const hpElement = document.getElementById("hp");
        hpElement.innerText=`HP : ${hpVal}`;

        const attack = document.getElementById("attack");
        attack.innerText=`Attack : ${attackVal}`;

        const defense = document.getElementById("defense");
        defense.innerText=`Defense : ${defenseVal}`;

        const specialAttack = document.getElementById("specialAttack");
        specialAttack.innerText=`Special Attack : ${special_attackVal}`;
        
        const specialDefense = document.getElementById("specialDefense");
        specialDefense.innerText=`Special Defense : ${speical_defenseVal}`;
        
        const speed = document.getElementById("speed");
        speed.innerText=`Speed : ${speedVal}`;
    }
    catch(error){
        console.error(error);
    }
}