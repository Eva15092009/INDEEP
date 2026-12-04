let avaliacoes = {};

// Salvar, atualizar ou remover uma avaliação

export function salvarAvaliacao(id, nota) {
  if (nota === 0) {
    delete avaliacoes[id];
  } else {
    avaliacoes[id] = nota;
  }
}

// Obter a nota de um filme específico

export function obterAvaliacao(id) {
  return avaliacoes[id] || 0;
}

// Obter todas as avaliações

export function obterAvaliacoes() {
  return { ...avaliacoes };
}