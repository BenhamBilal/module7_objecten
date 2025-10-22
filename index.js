// E1: Honden
// Maak enkele objecten met de naam hond1, hond2, ... met elk de eigenschappen naam (string), leeftijd (getal) en isSpeels (boolean). Zorg dat al deze honden in een array terecht komen.

let honden = [
  
    hond1 = {
      naam: "Beethoven",
      leeftijd: 5,
      isSpeels: true,
      stelVoor : function () {
        return `Hallo , ik ben ${this.naam} , ik ben ${this.leeftijd} jaar oud en ik ben speels`
      } 
    },
    hond2 = {
      naam: "Rex",
      leeftijd: 7,
      isSpeels: false,
    }
];

// E2: Voorstellen
// Zorg ervoor dat de honden van E1 zich kunnen voorstellen. Dit kan er bijvoorbeeld zo uitzien:

// hond1.stelVoor();
// /* Output:
// Hallo, ik ben Joske. Ik ben 5 jaar oud en ik ben speels.


// E3: Leeftijden
// Maak twee objecten, persoon1 en persoon2, elk met eigenschappen naam (string) en leeftijd (getal). Schrijf een functie genaamd vergelijkLeeftijd die de leeftijden van de twee personen vergelijkt en zegt wie ouder is.



console.log(hond1.stelVoor());


