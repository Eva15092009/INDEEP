// INDEEP - catálogo local de produções brasileiras
// Dados iniciais: confira anos e durações antes da apresentação.
// capa e banner: null, require de imagem local ou { uri: URL }.
// link: endereço autorizado para assistir à produção completa.
// nota: 0 significa sem avaliações; não representa nota real.

export const filmes = [
  {
    "id": 1,
    "titulo": "O Auto da Compadecida",
    "ano": 2000,
    "duracao": "1h 44min",
    "diretor": "Guel Arraes",
    "genero": [
      "Comédia",
      "Aventura"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/1cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/1banner.jpg'),
    "sinopse": "João Grilo e Chicó recorrem à esperteza para enfrentar as dificuldades da vida no sertão.",
    "link": "https://www.youtube.com/watch?v=6FI5ivjFePY",
    "nota": 0
  },
  {
    "id": 2,
    "titulo": "O Auto da Compadecida 2",
    "ano": 2024,
    "duracao": "1h 54min",
    "diretor": "Guel Arraes e Flávia Lacerda",
    "genero": [
      "Comédia",
      "Aventura"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/2cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/2banner.jpg'),
    "sinopse": "João Grilo retorna a Taperoá e reencontra Chicó em uma nova série de confusões.",
    "link": "https://www.youtube.com/watch?v=7apBEwjV8KM",
    "nota": 0
  },
  {
    "id": 3,
    "titulo": "Minha Mãe é uma Peça",
    "ano": 2013,
    "duracao": "1h 24min",
    "diretor": "André Pellenz",
    "genero": [
      "Comédia"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/3cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/3banner.jpg'),
    "sinopse": "Dona Hermínia relembra momentos da vida familiar depois de se desentender com os filhos.",
    "link": "https://www.youtube.com/watch?v=suY7e0gQ5Ow",
    "nota": 0
  },
  {
    "id": 4,
    "titulo": "Minha Mãe é uma Peça 2",
    "ano": 2016,
    "duracao": "1h 36min",
    "diretor": "César Rodrigues",
    "genero": [
      "Comédia"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/4cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/4banner.jpg'),
    "sinopse": "Dona Hermínia precisa conciliar sua carreira na televisão com as mudanças na vida dos filhos.",
    "link": "https://www.youtube.com/watch?v=j9tNIM1flFY",
    "nota": 0
  },
  {
    "id": 5,
    "titulo": "Minha Mãe é uma Peça 3",
    "ano": 2019,
    "duracao": "1h 49min",
    "diretor": "Susana Garcia",
    "genero": [
      "Comédia"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/5cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/5banner.jpg'),
    "sinopse": "Novidades na família desafiam Dona Hermínia a aceitar a independência dos filhos.",
    "link": "https://www.youtube.com/watch?v=gWAAlxMEVnw",
    "nota": 0
  },
  {
    "id": 6,
    "titulo": "Se Eu Fosse Você",
    "ano": 2006,
    "duracao": "1h 48min",
    "diretor": "Daniel Filho",
    "genero": [
      "Comédia",
      "Romance"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/6cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/6banner.jpg'),
    "sinopse": "Um casal troca de corpos e precisa aprender a enxergar a rotina pela perspectiva do outro.",
    "link": "https://www.youtube.com/watch?v=MfXjCRYXtJg",
    "nota": 0
  },
  {
    "id": 7,
    "titulo": "Se Eu Fosse Você 2",
    "ano": 2009,
    "duracao": "1h 36min",
    "diretor": "Daniel Filho",
    "genero": [
      "Comédia",
      "Romance"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/7cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/7banner.jpg'),
    "sinopse": "Cláudio e Helena voltam a trocar de corpos enquanto enfrentam uma crise no casamento.",
    "link": "https://www.youtube.com/watch?v=YeQ5FvQkN5Y",
    "nota": 0
  },
  {
    "id": 8,
    "titulo": "O Palhaço",
    "ano": 2011,
    "duracao": "1h 28min",
    "diretor": "Selton Mello",
    "genero": [
      "Comédia",
      "Drama"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/8cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/8banner.jpg'),
    "sinopse": "Um palhaço de circo itinerante questiona sua profissão e parte em busca de uma nova identidade.",
    "link": "",
    "nota": 0
  },
  {
    "id": 9,
    "titulo": "Saneamento Básico, o Filme",
    "ano": 2007,
    "duracao": "1h 52min",
    "diretor": "Jorge Furtado",
    "genero": [
      "Comédia"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/9cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/9banner.jpg'),
    "sinopse": "Moradores de uma pequena comunidade decidem produzir um filme para conseguir recursos para uma obra de saneamento.",
    "link": "https://www.youtube.com/watch?v=CuPjODnuQ7Y",
    "nota": 0
  },
  {
    "id": 10,
    "titulo": "Lisbela e o Prisioneiro",
    "ano": 2003,
    "duracao": "1h 46min",
    "diretor": "Guel Arraes",
    "genero": [
      "Romance",
      "Comédia"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/10cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/10banner.jpg'),
    "sinopse": "Uma jovem apaixonada por cinema conhece um aventureiro e vive uma história de amor cheia de confusões.",
    "link": "https://www.youtube.com/watch?v=UXxUYWxzBEA",
    "nota": 0
  },
  {
    "id": 11,
    "titulo": "Central do Brasil",
    "ano": 1998,
    "duracao": "1h 53min",
    "diretor": "Walter Salles",
    "genero": [
      "Drama"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/11cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/11banner.jpg'),
    "sinopse": "Uma escritora de cartas acompanha um menino pelo interior do Brasil em busca de seu pai.",
    "link": "https://www.youtube.com/watch?v=0qcuKcZYrBo",
    "nota": 0
  },
  {
    "id": 12,
    "titulo": "Ainda Estou Aqui",
    "ano": 2024,
    "duracao": "2h 17min",
    "diretor": "Walter Salles",
    "genero": [
      "Drama"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/12cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/12banner.jpg'),
    "sinopse": "Eunice Paiva luta por respostas e pela proteção de sua família durante a ditadura militar brasileira.",
    "link": "",
    "nota": 0
  },
  {
    "id": 13,
    "titulo": "Que Horas Ela Volta?",
    "ano": 2015,
    "duracao": "1h 52min",
    "diretor": "Anna Muylaert",
    "genero": [
      "Drama"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/13cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/13banner.jpg'),
    "sinopse": "A chegada da filha de uma empregada doméstica questiona as relações sociais dentro da casa onde ela trabalha.",
    "link": "https://www.youtube.com/watch?v=2ZOx_vY_vEE",
    "nota": 0
  },
  {
    "id": 14,
    "titulo": "Hoje Eu Quero Voltar Sozinho",
    "ano": 2014,
    "duracao": "1h 36min",
    "diretor": "Daniel Ribeiro",
    "genero": [
      "Romance",
      "Drama"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/14cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/14banner.jpg'),
    "sinopse": "Leonardo, um adolescente cego, busca independência e descobre novos sentimentos com a chegada de um colega.",
    "link": "",
    "nota": 0
  },
  {
    "id": 15,
    "titulo": "Dois Filhos de Francisco",
    "ano": 2005,
    "duracao": "2h 12min",
    "diretor": "Breno Silveira",
    "genero": [
      "Drama"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/15cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/15banner.jpg'),
    "sinopse": "Um pai sonha em transformar seus filhos em músicos e acompanha os desafios de sua trajetória.",
    "link": "https://www.youtube.com/watch?v=zXiQqQEeKAw",
    "nota": 0
  },
  {
    "id": 16,
    "titulo": "O Ano em Que Meus Pais Saíram de Férias",
    "ano": 2006,
    "duracao": "1h 44min",
    "diretor": "Cao Hamburger",
    "genero": [
      "Drama"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/16cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/16banner.jpg'),
    "sinopse": "Um menino passa a viver com novos vizinhos em São Paulo durante a Copa de 1970 e a ditadura militar.",
    "link": "https://www.youtube.com/watch?v=4uH-MrthFNM",
    "nota": 0
  },
  {
    "id": 17,
    "titulo": "Bacurau",
    "ano": 2019,
    "duracao": "2h 11min",
    "diretor": "Kleber Mendonça Filho e Juliano Dornelles",
    "genero": [
      "Suspense",
      "Ficção científica"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/17cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/17banner.jpg'),
    "sinopse": "Uma comunidade do sertão percebe acontecimentos estranhos e se une para proteger seu território.",
    "link": "",
    "nota": 0
  },
  {
    "id": 18,
    "titulo": "O Som ao Redor",
    "ano": 2012,
    "duracao": "2h 11min",
    "diretor": "Kleber Mendonça Filho",
    "genero": [
      "Drama",
      "Suspense"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/18cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/18banner.jpg'),
    "sinopse": "A chegada de uma equipe de segurança privada altera a rotina de uma rua de Recife.",
    "link": "https://www.youtube.com/watch?v=OOUtn06aP9I",
    "nota": 0
  },
  {
    "id": 19,
    "titulo": "O Lobo Atrás da Porta",
    "ano": 2013,
    "duracao": "1h 40min",
    "diretor": "Fernando Coimbra",
    "genero": [
      "Suspense",
      "Drama"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/19cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/19banner.jpg'),
    "sinopse": "O desaparecimento de uma criança revela conflitos e segredos entre adultos envolvidos no caso.",
    "link": "",
    "nota": 0
  },
  {
    "id": 20,
    "titulo": "O Homem do Futuro",
    "ano": 2011,
    "duracao": "1h 46min",
    "diretor": "Cláudio Torres",
    "genero": [
      "Ficção científica",
      "Romance",
      "Comédia"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/20cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/20banner.jpg'),
    "sinopse": "Um cientista viaja ao passado e tenta mudar acontecimentos que marcaram sua juventude.",
    "link": "https://www.youtube.com/watch?v=TqJ2gXC2b5Q",
    "nota": 0
  },
  {
    "id": 21,
    "titulo": "Cine Holliúdy",
    "ano": 2012,
    "duracao": "1h 31min",
    "diretor": "Halder Gomes",
    "genero": [
      "Comédia"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/21cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/21banner.jpg'),
    "sinopse": "Um exibidor de cinema luta para manter viva a paixão pela sétima arte no interior do Ceará.",
    "link": "https://www.youtube.com/watch?v=7W9a7oeEhZY",
    "nota": 0
  },
  {
    "id": 22,
    "titulo": "O Menino e o Mundo",
    "ano": 2013,
    "duracao": "1h 20min",
    "diretor": "Alê Abreu",
    "genero": [
      "Animação",
      "Aventura"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/22cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/22banner.jpg'),
    "sinopse": "Um menino deixa sua aldeia em busca do pai e descobre um mundo marcado por contrastes sociais.",
    "link": "",
    "nota": 0
  },
  {
    "id": 23,
    "titulo": "Uma História de Amor e Fúria",
    "ano": 2013,
    "duracao": "1h 38min",
    "diretor": "Luiz Bolognesi",
    "genero": [
      "Animação",
      "Aventura",
      "Romance"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/23cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/23banner.jpg'),
    "sinopse": "Uma história de amor atravessa diferentes períodos da história brasileira.",
    "link": "https://www.youtube.com/watch?v=8KOGMoLUyK4",
    "nota": 0
  },
  {
    "id": 24,
    "titulo": "Tito e os Pássaros",
    "ano": 2018,
    "duracao": "1h 13min",
    "diretor": "Gustavo Steinberg, Gabriel Bitar e André Catoto",
    "genero": [
      "Animação",
      "Aventura"
    ],
    "tipo": "Filmes",
    capa: require('../../assets/images/filmes/cartazes/24cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/24banner.jpg'),
    "sinopse": "Um menino e seus amigos investigam uma epidemia ligada ao medo e ao canto dos pássaros.",
    "link": "https://www.youtube.com/watch?v=FL7marNdmj0",
    "nota": 0
  },
  {
    "id": 25,
    "titulo": "Ilha das Flores",
    "ano": 1989,
    "duracao": "13min",
    "diretor": "Jorge Furtado",
    "genero": [
      "Documentário"
    ],
    "tipo": "Curtas",
    capa: require('../../assets/images/filmes/cartazes/25cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/25banner.jpg'),
    "sinopse": "O percurso de um tomate serve para refletir sobre consumo, desigualdade e desperdício.",
    "link": "https://www.youtube.com/watch?v=jO8xT5q4ahE",
    "nota": 0
  },
  {
    "id": 26,
    "titulo": "Vida Maria",
    "ano": 2006,
    "duracao": "9min",
    "diretor": "Márcio Ramos",
    "genero": [
      "Animação",
      "Drama"
    ],
    "tipo": "Curtas",
    capa: require('../../assets/images/filmes/cartazes/26cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/26banner.jpg'),
    "sinopse": "A rotina de uma menina no sertão revela como a falta de oportunidades pode atravessar gerações.",
    "link": "https://www.youtube.com/watch?v=yFpoG_htum4",
    "nota": 0
  },
  {
    "id": 27,
    "titulo": "O Xadrez das Cores",
    "ano": 2004,
    "duracao": "22min",
    "diretor": "Marco Schiavon",
    "genero": [
      "Drama"
    ],
    "tipo": "Curtas",
    capa: require('../../assets/images/filmes/cartazes/27cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/27banner.jpg'),
    "sinopse": "Uma empregada doméstica e sua patroa desenvolvem uma relação marcada por preconceito e pelo jogo de xadrez.",
    "link": "https://www.youtube.com/watch?v=NavkKM7w-cc",
    "nota": 0
  },
  {
    "id": 28,
    "titulo": "Eu Não Quero Voltar Sozinho",
    "ano": 2010,
    "duracao": "17min",
    "diretor": "Daniel Ribeiro",
    "genero": [
      "Romance",
      "Drama"
    ],
    "tipo": "Curtas",
    capa: require('../../assets/images/filmes/cartazes/28cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/28banner.jpg'),
    "sinopse": "A chegada de um novo aluno transforma a amizade e os sentimentos de um adolescente cego.",
    "link": "",
    "nota": 0
  },
  {
    "id": 29,
    "titulo": "A Ilha",
    "ano": 2008,
    "duracao": "9min",
    "diretor": "Alê Camargo",
    "genero": [
      "Animação",
      "Comédia"
    ],
    "tipo": "Curtas",
    capa: require('../../assets/images/filmes/cartazes/29cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/29banner.jpg'),
    "sinopse": "Um homem enfrenta dificuldades para atravessar uma avenida movimentada da cidade.",
    "link": "https://www.youtube.com/watch?v=XjWF6QjAS-A",
    "nota": 0
  },
  {
    "id": 30,
    "titulo": "Guaxuma",
    "ano": 2018,
    "duracao": "14min",
    "diretor": "Nara Normande",
    "genero": [
      "Animação",
      "Documentário"
    ],
    "tipo": "Curtas",
    capa: require('../../assets/images/filmes/cartazes/30cartaz.jpg'),
    banner: require('../../assets/images/filmes/banners/30banner.jpg'),
    "sinopse": "Memórias de infância e amizade são reconstruídas por meio de diferentes técnicas de animação.",
    "link": "https://www.youtube.com/watch?v=mQ3nkVy-C2o",
    "nota": 0
  }
];
