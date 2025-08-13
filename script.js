function estPair(nombre){
    return nombre % 2 === 0;
}

function verifier() {
    let valeur = document.getElementById("nombre").value;
    let resultat = document.getElementById("resultat")
    
    if(valeur === ""){
        resultat.textContent = "veuiller entrer un nombre";
        return
    }
    
    if(estPair(Number(valeur))){
        resultat.textContent = `${valeur} est paire`;
        resultat.style.color = "green"
    }  else {
        resultat.textContent = `${valeur} est impair ❌`;
        resultat.style.color = "red";
    }


}