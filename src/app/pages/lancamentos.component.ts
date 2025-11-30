import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { LancamentoService } from '../services/lancamento.service';
import { Lancamento } from '../models/lancamento.model';

@Component({
  selector: 'app-lancamentos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lancamentos.component.html',
  styleUrls: ['./lancamentos.component.css']
})
export class LancamentosComponent implements OnInit {

  lancamento!: Lancamento;

  constructor(
    private route: ActivatedRoute,
    private lancamentoService: LancamentoService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.lancamentoService.buscarPorId(id).subscribe({
      next: (l) => this.lancamento = l,
      error: (err) => console.error('Erro ao carregar lançamento:', err)
    });
  }

  salvar() {
    this.lancamentoService.salvar(this.lancamento).subscribe({
      next: () => alert('Lançamento atualizado!'),
      error: (err) => console.error('Erro ao salvar:', err)
    });
  }
}
