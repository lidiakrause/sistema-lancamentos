export interface Professor {
  id: number;
  matricula: string;
  nome: string;
  cpf: string;
}

export interface Disciplina {
  id: number;
  codigo: string;
  descricao: string;
  ementa: string;
  professor: Professor;
}