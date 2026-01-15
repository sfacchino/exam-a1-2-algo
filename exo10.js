    function filtrerDoublon(tab) {
        let newtab = [];
    for (let i = 0; i < tab.length; i++) {
        let existe = false
    
    for (let j = 0; j < newtab.length; j++) {
        if (tab[i] === newtab[j]) {
             existe = true
        }
    }
        if (existe === false) {
            newtab.push(tab[i]);
        }
    
    }
    return newtab
	
}

console.log(filtrerDoublon([1, 2, 3])); // Résultat attendu: [1]
console.log(filtrerDoublon([1, 1, 2, 2, 3])) // Résultat attendu: [1, 2]
console.log(filtrerDoublon([1, 1, 4, 3, 4, 2])) // Résultat attendu: [1, 4]
console.log(filtrerDoublon([0, 0, 16, 25, 24, 16, 24, 2, 16, 4])) // Résultat attendu: [0, 16, 24]