function inverserTableau(tab) {
    let newtab = [];
    for (let i = tab.length - 1; i >= 0; i--) {
        newtab.push(tab[i]);
    }
    return newtab
}

console.log(inverserTableau([1, 2, 3])); // Résultat attendu: [3, 2, 1]
console.log(inverserTableau(["a", "b", "c"])); // Résultat attendu: ["c", "b", "a"]
console.log(inverserTableau([])); // Résultat attendu: []