export const fakeUsers = [
  { id: 1, nom: "Bennani", prenom: "Mohamed", email: "admin@test.com", password: "123456", role: "admin", actif: true },
  { id: 2, nom: "Alaoui", prenom: "Sara", email: "enseignant@test.com", password: "123456", role: "enseignant", actif: true },
  { id: 3, nom: "Karimi", prenom: "Youssef", email: "etudiant@test.com", password: "123456", role: "etudiant", actif: true },
];

export const fakeFilieres = [
  { id: 1, libelle: "Informatique", description: "Filière génie informatique" },
  { id: 2, libelle: "Réseaux", description: "Filière réseaux et télécoms" },
  { id: 3, libelle: "Gestion", description: "Filière gestion des entreprises" },
];

export const fakeAnnees = [
  { id: 1, libelle: "2022-2023", dateDebut: "2022-09-01", dateFin: "2023-06-30" },
  { id: 2, libelle: "2023-2024", dateDebut: "2023-09-01", dateFin: "2024-06-30" },
  { id: 3, libelle: "2024-2025", dateDebut: "2024-09-01", dateFin: "2025-06-30" },
];

export const fakeDocuments = [
  { id: 1, titre: "Système de gestion des stocks", auteur: "Karim Alami", filiere: "Informatique", filiere_id: 1, annee: "2023-2024", annee_id: 2, statut: "VALIDE", dateDepot: "2024-01-15", taille: "2.4 MB" },
  { id: 2, titre: "Application mobile de livraison", auteur: "Fatima Zohra", filiere: "Informatique", filiere_id: 1, annee: "2023-2024", annee_id: 2, statut: "VALIDE", dateDepot: "2024-02-10", taille: "3.1 MB" },
  { id: 3, titre: "Infrastructure réseau d'entreprise", auteur: "Omar Benali", filiere: "Réseaux", filiere_id: 2, annee: "2022-2023", annee_id: 1, statut: "VALIDE", dateDepot: "2023-05-20", taille: "1.8 MB" },
  { id: 4, titre: "Analyse financière PME", auteur: "Nadia Chraibi", filiere: "Gestion", filiere_id: 3, annee: "2023-2024", annee_id: 2, statut: "EN_ATTENTE", dateDepot: "2024-03-05", taille: "4.2 MB" },
  { id: 5, titre: "Plateforme e-learning", auteur: "Hamza Tazi", filiere: "Informatique", filiere_id: 1, annee: "2024-2025", annee_id: 3, statut: "VALIDE", dateDepot: "2024-11-12", taille: "5.0 MB" },
];

export const fakeComments = [
  { id: 1, document_id: 1, auteur: "Prof. Alaoui", contenu: "Très bon travail, la méthodologie est bien structurée.", date_creation: "2024-01-20T10:30:00" },
  { id: 2, document_id: 1, auteur: "Prof. Bennis", contenu: "La partie conception UML mérite d'être approfondie.", date_creation: "2024-01-22T14:15:00" },
  { id: 3, document_id: 2, auteur: "Prof. Alaoui", contenu: "Excellent projet, bien présenté.", date_creation: "2024-02-15T09:00:00" },
];