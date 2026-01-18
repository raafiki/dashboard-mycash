export type GoalStatus = 'active' | 'completed' | 'cancelled';

export interface Goal {
  id: string;
  title: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  status: GoalStatus;
  memberId: string | null; // ID do membro responsável, null se for da família
  category?: string;
  createdAt: Date;
  updatedAt: Date;
}
