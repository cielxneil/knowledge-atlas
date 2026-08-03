// Représente une entité Animal dans Knowledge Atlas
// Cette structure prépare la future évolution vers Entity
// pour gérer :
// - animaux
// - insectes
// - plantes
// - personnes
// - lieux
// - objets historiques

export interface Animal {

  // Identifiant unique PostgreSQL
  id: number;

  // Nom commun
  // Exemple : Lion, Shark, Eagle
  name: string;

  // Domaine biologique
  // Exemple : Mammifère, Poisson, Insecte
  category: string;

  // Description générale
  description: string | null;


  // Milieu naturel
  // Exemple : Savane africaine, Océan
  habitat?: string | null;


  // Particularités de l'entité
  // Exemple :
  // [
  //  "Prédateur",
  //  "Vit en groupe"
  // ]
  characteristics?: string[];


  // Préparation future Knowledge Graph
  scientific_name?: string | null;


  // Préparation image
  image_url?: string | null;

}



// Données envoyées lors de la création
export interface AnimalCreate {

  name: string;

  description: string;

  category: string;

  habitat?: string;

  characteristics?: string[];

}



// Données envoyées lors d'une modification
export interface AnimalUpdate {

  name?: string;

  description?: string;

  category?: string;

  habitat?: string;

  characteristics?: string[];

}