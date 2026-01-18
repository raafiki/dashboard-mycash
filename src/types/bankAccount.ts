export interface BankAccount {
  id: string;
  name: string;
  holderId: string; // ID do membro titular
  balance: number; // Saldo atual
  bankName?: string;
  accountNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}
