Nome: Maria Luiza de Oliveira Pinholate

Número da matrícula: 909860

### Proposta do projeto: 
Um site feito para mostrar aos usuários filmes que ainda serão lançados, exibindo imagem, nome, descrição, gênero e data de lançamento.
O projeto também possui uma página de detalhes para cada filme, mostrando informações mais completas e algumas cenas do filme selecionado.

###  Print HOME-PAGE desktop: 

![Print home page desktop ](/assets/img/desktop1.png)

![Print home page desktop ](/assets/img/desktop2.png)


### Print da pagina de DETALHES desktop: 

![Print pagina de DETALHES desktop ](/assets/img/desktop3.png)


### Print HOME-PAGE mobile: 

![Print home page mobile ](/assets/img/mobile1.png)

![Print home page mobile ](/assets/img/mobile2.png)


### Print da pagina de DETALHES mobile: 

![Print pagina de DETALHES mobile ](/assets/img/mobile3.png)


### Estrutura JSON Utilizada: 
```javascript

const dados = {
  filmes: [
    {
      id: 1,
      nome: "Mistério Sombrio",
      descricao: "Um filme cheio de mistério e suspense.",
      conteudo: "Uma investigação sombria revela segredos escondidos e acontecimentos inexplicáveis que desafiam a lógica.",
      data: " 4 de Abril de 2026",
      mes: "Abril",
      genero: "Suspense",
      classificacao: "16+",
      duracao: "1h 48min",
      imagem_principal: "assets/img/misterio-sombrio1.jpg",
      destaque: true,
      fotos: [
        {
          id: 1,
          nome: "Cena de investigação",
          descricao: "Personagem analisando pistas",
          imagem: "assets/img/misterio-sombrio2.jpg",
        },
        {
          id: 2,
          nome: "Cena de tensão",
          descricao: "Momento decisivo",
          imagem: "assets/img/misterio-sombrio3.jpg",
        }
      ]
    },
    {
      id: 2,
      nome: "O Computador",
      descricao: "Uma história envolvente que prende do começo ao fim.",
      conteudo: "Uma inteligência artificial começa a tomar decisões próprias e coloca todos em risco.",
      data: "20 de Maio de 2026",
      mes: "Maio",
      genero: "Ficção Científica",
      classificacao: "14+",
      duracao: "2h 05min",
      imagem_principal: "assets/img/computador1.jpg",
      destaque: false,
      fotos: [
        {
          id: 1,
          nome: "Laboratório",
          descricao: "Criação da IA",
          imagem: "assets/img/computador2.jpg",
        },
        {
          id: 2,
          nome: "Sistema ativo",
          descricao: "IA fora de controle",
          imagem: "assets/img/computador3.jpg",
        }
      ]
    },
    {
      id: 3,
      nome: "Roubo Perfeito",
      descricao: "Uma jornada emocionante cheia de reviravoltas.",
      conteudo: "Um grupo planeja o assalto perfeito, mas imprevistos colocam tudo em risco.",
      data: "2 de Junho de 2026",
      mes: "Junho",
      genero: "Ação",
      classificacao: "14+",
      duracao: "1h 55min",
      imagem_principal: "assets/img/roubo1.jpg",
      destaque: true,
      fotos: [
        {
          id: 1,
          nome: "Planejamento",
          descricao: "Estratégia sendo montada",
          imagem: "assets/img/roubo2.jpg",
        },
        {
          id: 2,
          nome: "Execução",
          descricao: "Momento do roubo",
          imagem: "assets/img/roubo3.jpg",
        }
      ]
    },
    {
      id: 4,
      nome: "Medo Profundo",
      descricao: "Uma história intrigante com momentos surpreendentes.",
      conteudo: "Uma expedição submarina descobre algo assustador nas profundezas do oceano.",
      data: "7 de Julho de 2026",
      mes: "Julho",
      genero: "Terror",
      classificacao: "18+",
      duracao: "1h 42min",
      imagem_principal: "assets/img/medo1.jpg",
      destaque: false,
      fotos: [
        {
          id: 1,
          nome: "Exploração",
          descricao: "Mergulho no oceano",
          imagem: "assets/img/medo2.jpg"
        },
        {
          id: 2,
          nome: "Descoberta",
          descricao: "Criatura misteriosa",
          imagem: "assets/img/medo3.jpg"
        }
      ]
    },
    {
      id: 5,
      nome: "O Celular Secreto",
      descricao: "Uma trama intensa que desafia a mente.",
      conteudo: "Um celular misterioso revela segredos perigosos e muda a vida de quem o encontra.",
      data: "19 de Agosto de 2026",
      mes: "Agosto",
      genero: "Drama ",
      classificacao: "14+",
      duracao: "1h 50min",
      imagem_principal: "assets/img/celular1.jpg",
      destaque: false,
      fotos: [
        {
          id: 1,
          nome: "Descoberta",
          descricao: "O celular é encontrado",
          imagem: "assets/img/celular2.jpg",
        },
        {
          id: 2,
          nome: "Segredos",
          descricao: "Descobertas misteriosas",
          imagem: "assets/img/celular3.jpg",
        }
      ]
    },
    {
      id: 6,
      nome: "Silêncio",
      descricao: "Um filme cheio de ação, mistério e emoção.",
      conteudo: "Em um mundo onde qualquer som pode ser fatal, sobreviver exige silêncio absoluto.",
      data: "2 de Setembro de 2026",
      mes: "Setembro",
      genero: "Ação",
      classificacao: "16+",
      duracao: "2h 10min",
      imagem_principal: "assets/img/s1.jpg",
      destaque: true,
      fotos: [
        {
          id: 1,
          nome: "Silencio Absoluto",
          descricao: "Momento do pensamento",
          imagem: "assets/img/s2.jpg",
        },
        {
          id: 2,
          nome: "Perigo",
          descricao: "A ameaça se aproxima",
          imagem: "assets/img/s3.jpg"
        }
      ]
    }
  ]
}

```