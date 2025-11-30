import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { DisciplinaService } from '../services/disciplina.service';
import { Disciplina } from '../models/disciplina.model';

@Component({
  selector: 'app-disciplinas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './disciplinas.component.html',
  styleUrls: ['./disciplinas.component.css'],
})
export class DisciplinasComponent implements OnInit {

  disciplinas: Disciplina[] = [];

  constructor(
    private disciplinaService: DisciplinaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.disciplinaService.listar().subscribe({
      next: (data) => this.disciplinas = data,
      error: (err) => console.error("Erro ao carregar disciplinas:", err)
    });
  }

 abrir(id: number) {
 this.router.navigate(['/alunos', id]);
}
}