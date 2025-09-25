// Interface définissant la structure complète d'une tâche
// Interface définissant la structure complète d'une tâche
// Interface définissant la structure complète d'une tâche
export interface Task {
  id: number;
  title: string;
  description?: string | null;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: number;
  image?: string | null; // nom du fichier
  file?: string | null;  // nom du fichier
  vocal?: string | null;

}

// Type pour la création d'une nouvelle tâche (sans id et dates)
export type CreateTaskDTO = {
  title: string;
  description?: string;
  image?: string | null; // nom du fichier
  file?: string | null;  // nom du fichier
  vocal?: string | null;
};

export type UpdateTaskDTO = Partial<CreateTaskDTO> & {
  completed?: boolean;
};





// Type pour la mise à jour d'une tâche (tous les champs sont optionnels)

// export type UpdateTaskDTO = Partial<CreateTaskDTO> & {
//   completed?: boolean;  // Ajout du champ completed optionnel
// };