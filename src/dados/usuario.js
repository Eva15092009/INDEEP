let nomeUsuario = 'Usuário';

export function salvarUsuario(nome) {
  nomeUsuario = nome;
}

export function obterUsuario() {
  return nomeUsuario;
}