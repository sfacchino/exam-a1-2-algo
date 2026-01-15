
function premierElement(tab) {
    for (let i = 0; i < tab.length; i++){
        return tab[i]
    }
     return null
}

console.log(premierElement([1, 2, 3])); // Résultat attendu: 1
console.log(premierElement(["a", "b", "c"])); // Résultat attendu: "a"
console.log(premierElement([])); // Résultat attendu: null