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
const lista = document.getElementById("lista-filmes")

if (lista) {
  dados.filmes.forEach(filme => {
    const col = document.createElement("div")
    col.className = "col-12 col-md-4 mb-4"

    col.innerHTML = `
      <div class="card bg-dark text-white h-100">
        <img src="${filme.imagem_principal}" class="card-img-top">
        <div class="card-body text-center">
          <h5>${filme.nome}</h5>
          <p>${filme.descricao}</p>
          <p>📅 ${filme.mes}</p>
          <a href="detalhes.html?id=${filme.id}" class="btn btn-danger">
            Ver mais
          </a>
        </div>
      </div>
    `

    lista.appendChild(col)
  })
}



const params = new URLSearchParams(window.location.search)
const id = params.get("id")

if (id) {
  const filme = dados.filmes.find(f => f.id == id)
    if (filme) {

  const container = document.getElementById("detalhes-container")

  container.innerHTML = `
    <div class="row">
      <div class="col-md-6">
        <img src="${filme.imagem_principal}" class="img-fluid rounded">
      </div>

      <div class="col-md-6">
        <h1>${filme.nome}</h1>
        <p><strong>Data de Lançamento:</strong> ${filme.data}</p>
        <p><strong>Gênero:</strong> ${filme.genero}</p>
         <p><strong>Duração:</strong> ${filme.duracao}</p>
          <p><strong>Classificação indicativa:</strong> ${filme.classificacao}</p>
        <p>${filme.descricao}</p>
        <p>${filme.conteudo}</p>
      </div>
    </div>
  `

  const fotosContainer = document.getElementById("fotos-container")

  filme.fotos.forEach(foto => {
    const col = document.createElement("div")
    col.className = "col-12 col-md-4 mb-4"

    col.innerHTML = `
      <div class="card bg-secondary text-white">
        <img src="${foto.imagem}" class="card-img-top">
        <div class="card-body text-center">
          <h5>${foto.nome}</h5>
          <p>${foto.descricao}</p>
        </div>
      </div>
    `

    fotosContainer.appendChild(col)
  })
}
}

const carouselInner = document.getElementById("carousel-inner")

if (carouselInner) {

  const destaques = dados.filmes.filter(f => f.destaque)
  const indicators = document.getElementById("carousel-indicators")

  destaques.forEach((filme, index) => {
    const item = document.createElement("div")
    item.className = `carousel-item ${index === 0 ? "active" : ""}`
    if (indicators) {
      const btn = document.createElement("button")
      btn.type = "button"
      btn.setAttribute("data-bs-target", "#carouselDestaques")
      btn.setAttribute("data-bs-slide-to", index)
      if (index === 0) btn.classList.add("active")
      indicators.appendChild(btn)
    }

    item.innerHTML = `
  <a href="detalhes.html?id=${filme.id}" class="text-decoration-none text-white">
    <div class="position-relative">
      <img src="${filme.imagem_principal}" class="d-block w-100 rounded">

      <div class="position-absolute bottom-0 start-0 p-4 bg-dark bg-opacity-75 w-100">
        <h3>${filme.nome}</h3>
        <p>${filme.descricao}</p>
      </div>
    </div>
  </a>
`

    carouselInner.appendChild(item)
  })
}