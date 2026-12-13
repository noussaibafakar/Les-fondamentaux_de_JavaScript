let prix ="250";
let quantite ="3";
const tauxTVA =0.20;


console.log(typeof(prix));
console.log(typeof(quantite));
console.log(typeof(tauxTVA));


console .log (prix + quantite);//ona la concatenation 

console . log (prix * quantite);// 750 convertion implice coercion

Number(prix);
Number(quantite);

let montantHT= prix*quantite;
let montantTVA= montantHT*tauxTVA;
let montantTTC=montantHT + montantTVA;

console.log(montantHT);
console.log(montantTVA);
console.log(montantTTC);

let produit = { 
    id:1,
    nom : "Clavier",
    prix : 250,
    quantite : 2 ,
    categorie : "Informatique"

}
console.log(produit);
produit.prix = 280; 

produit.etat = true;
produit.description = null;

console.log(produit);

delete produit.categorie;



console.log(produit.marque);//undefined

let p1 = {
nom: "Souris",
prix: 150
};
let p2 = p1;
p2.prix = 200;

console . log(p1);
console . log(p2);
// p1 et p2 on meme produit(obj) avec deux ref diff

let p3 ={...p1};

p3.prix=300;
console.log(p1);
console.log(p2);// copie superficielle de p1
console.log(p3);//p3 fait une copie profonde de p1


console.log(p1 === p2);
console.log(p1 === p3);