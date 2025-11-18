import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface OpcaoSelecionada {
   nome: string;          // Ex: "Omelete com Vegetais"
   descricao: string;     // Ex: "Omelete leve com vegetais frescos"
   periodoNome: string;   // Ex: "Café da Manhã"
   diaNome: string;       // Ex: "Segunda-feira"
}

@Injectable({
   providedIn: 'root'
})
export class CardapioService {
   // Estrutura: { [diaNome: string]: OpcaoSelecionada[] }
   private cardapioSemanal = new BehaviorSubject<Record<string, OpcaoSelecionada[]>>({});
   cardapioSemanal$ = this.cardapioSemanal.asObservable();

   /** 
    * Adiciona ou atualiza a refeição escolhida para um dia e período 
    */
c

   /** Retorna o cardápio atual (útil para debug ou salvar em storage) */
   getCardapioAtual() {
      return this.cardapioSemanal.value;
   }
}