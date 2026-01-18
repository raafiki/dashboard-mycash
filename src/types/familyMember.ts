export interface FamilyMember {
  id: string;
  name: string;
  role: string; // Função na família (Pai, Mãe, Filho, etc)
  avatarUrl?: string; // URL do avatar
  email?: string;
  monthlyIncome?: number; // Renda mensal estimada (opcional)
  createdAt: Date;
  updatedAt: Date;
}
