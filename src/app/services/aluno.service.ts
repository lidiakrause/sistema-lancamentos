import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Aluno } from '../models/aluno.model';

@Injectable({
  providedIn: 'root'
})
export class AlunoService {
  private apiUrl = 'http://http://localhost:8080/swagger-ui/index.html:8080/alunos';

  constructor(private http: HttpClient) {}

  // Lista todos os alunos do backend
  listar(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.apiUrl);
  }

  // Busca um aluno por id 
  buscarPorId(id: number): Observable<Aluno> {
    return this.http.get<Aluno>(`${this.apiUrl}/${id}`);
  }

  getAlunosDaDisciplina(codigoDisciplina: number): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(`${this.apiUrl}/por-disciplina/${codigoDisciplina}`);
  }

}
