import { Aluno } from './aluno.model';
import { Disciplina } from './disciplina.model';

export interface Lancamento {
  id: number;
  aluno: Aluno;
  disciplina: Disciplina;

  nota1Bim: number;
  nota2Bim: number;
  faltas1Bim: number;
  faltas2Bim: number;

  matriculado: boolean;
  situacao: string;
}
