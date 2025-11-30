import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { AlunoService } from '../services/aluno.service';
import { Aluno } from '../models/aluno.model';

@Component({
  selector: 'app-alunos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alunos.component.html',
  styleUrls: ['./alunos.component.css'],
})
export class AlunosComponent implements OnInit {

  alunos: Aluno[] = [];
  idDisciplina!: number;

  constructor(
    private alunoService: AlunoService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {

    this.idDisciplina = Number(this.route.snapshot.paramMap.get('id'));

    this.alunoService.getAlunosDaDisciplina(this.idDisciplina).subscribe({
      next: (data) => this.alunos = data,
      error: (err) => console.error('Erro ao carregar alunos', err)
    });
  }

  abrir(alunoId: number) {
    this.router.navigate([
      '/lancamentos',
      this.idDisciplina,
      alunoId
    ]);
  }

}
