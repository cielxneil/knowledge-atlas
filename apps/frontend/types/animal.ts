// ============================================================
// Knowledge Atlas
// TypeScript models - Animal
// ============================================================

/**
 * Représente un animal récupéré depuis l'API.
 *
 * Cette interface prépare l'évolution future de Knowledge Atlas
 * vers un modèle générique "Entity".
 */
export interface Animal {
  /**
   * Identifiant unique PostgreSQL.
   */
  id: number;

  /**
   * Nom commun de l'animal.
   *
   * Exemple :
   * - Lion
   * - Eagle
   * - Shark
   */
  name: string;

  /**
   * Catégorie biologique.
   *
   * Exemple :
   * - Mammifère
   * - Poisson
   * - Oiseau
   */
  category: string;

  /**
   * Description générale.
   */
  description: string | null;

  /**
   * Milieu naturel.
   *
   * Exemple :
   * - Savane africaine
   * - Océan
   * - Forêt tropicale
   */
  habitat?: string | null;

  /**
   * Liste des caractéristiques principales.
   *
   * Exemple :
   * [
   *   "Prédateur",
   *   "Vit en groupe"
   * ]
   */
  characteristics?: string[];

  /**
   * Nom scientifique.
   *
   * Prépare la future partie Knowledge Graph.
   */
  scientific_name?: string | null;

  /**
   * URL de l'image.
   */
  image_url?: string | null;
}

// ============================================================
// Create
// ============================================================

/**
 * Données envoyées à l'API lors de la création
 * d'un nouvel animal.
 */
export interface AnimalCreate {
  name: string;

  description: string;

  category: string;

  habitat?: string;

  characteristics?: string[];
}

// ============================================================
// Update
// ============================================================

/**
 * Données envoyées à l'API lors de la modification
 * d'un animal existant.
 *
 * Tous les champs sont optionnels car l'API peut accepter
 * une modification partielle.
 */
export interface AnimalUpdate {
  name?: string;

  description?: string;

  category?: string;

  habitat?: string;

  characteristics?: string[];
}