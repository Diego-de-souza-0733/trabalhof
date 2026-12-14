// Primeira imagem = principal; demais = galeria.
const produtos = [
    {
        "id": 1,
        "nome": "Jaqueta Yamaha Racing",
        "categoria": "Jaquetas",
        "preco": 849,
        "imagens": [
            "imagens/produto-01-1.png"
        ]
    },
    {
        "id": 2,
        "nome": "Jaqueta Mercedes Racing",
        "categoria": "Jaquetas",
        "preco": 899,
        "imagens": [
            "imagens/produto-02-1.png"
        ]
    },
    {
        "id": 3,
        "nome": "Jaqueta Alpinestars",
        "categoria": "Jaquetas",
        "preco": 879,
        "imagens": [
            "imagens/produto-03-1.png"
        ]
    },
    {
        "id": 4,
        "nome": "Jaqueta Floral",
        "categoria": "Jaquetas",
        "preco": 799,
        "imagens": [
            "imagens/produto-04-1.png"
        ]
    },
    {
        "id": 5,
        "nome": "Jaqueta Red Legacy",
        "categoria": "Jaquetas",
        "preco": 749,
        "imagens": [
            "imagens/produto-05-1.png"
        ]
    },
    {
        "id": 6,
        "nome": "Jaqueta Blackair",
        "categoria": "Jaquetas",
        "preco": 699,
        "imagens": [
            "imagens/produto-06-1.png"
        ]
    },
    {
        "id": 7,
        "nome": "Jaqueta Triumph",
        "categoria": "Jaquetas",
        "preco": 899,
        "imagens": [
            "imagens/produto-07-1.png",
            "imagens/produto-07-2.png",
            "imagens/produto-07-3.png",
            "imagens/produto-07-4.png"
        ]
    },
    {
        "id": 8,
        "nome": "Jaqueta Leather J",
        "categoria": "Jaquetas",
        "preco": 859,
        "imagens": [
            "imagens/produto-08-1.png",
            "imagens/produto-08-2.png"
        ]
    },
    {
        "id": 9,
        "nome": "Bolsa Black Texture",
        "categoria": "Bolsas",
        "preco": 649,
        "imagens": [
            "imagens/produto-09-1.png"
        ]
    },
    {
        "id": 10,
        "nome": "Bolsa Caramelo",
        "categoria": "Bolsas",
        "preco": 699,
        "imagens": [
            "imagens/produto-10-1.png"
        ]
    },
    {
        "id": 11,
        "nome": "Bolsa Coffee",
        "categoria": "Bolsas",
        "preco": 599,
        "imagens": [
            "imagens/produto-11-1.png"
        ]
    },
    {
        "id": 12,
        "nome": "Bolsa Black Matelasse",
        "categoria": "Bolsas",
        "preco": 749,
        "imagens": [
            "imagens/produto-12-1.png"
        ]
    },
    {
        "id": 13,
        "nome": "Mochila Caramelo",
        "categoria": "Mochilas",
        "preco": 649,
        "imagens": [
            "imagens/produto-13-1.png"
        ]
    },
    {
        "id": 14,
        "nome": "Mochila Black",
        "categoria": "Mochilas",
        "preco": 599,
        "imagens": [
            "imagens/produto-14-1.png"
        ]
    },
    {
        "id": 15,
        "nome": "Mochila Vintage",
        "categoria": "Mochilas",
        "preco": 749,
        "imagens": [
            "imagens/produto-15-1.png"
        ]
    },
    {
        "id": 16,
        "nome": "Mochila Executiva Café",
        "categoria": "Mochilas",
        "preco": 799,
        "imagens": [
            "imagens/produto-16-1.png"
        ]
    },
    {
        "id": 17,
        "nome": "Bolsa Classic Caramelo",
        "categoria": "Bolsas",
        "preco": 649,
        "imagens": [
            "imagens/produto-17-1.png"
        ]
    },
    {
        "id": 18,
        "nome": "Bolsa Bella",
        "categoria": "Bolsas",
        "preco": 699,
        "imagens": [
            "imagens/produto-18-1.png"
        ]
    },
    {
        "id": 19,
        "nome": "Bolsa Textura Café",
        "categoria": "Bolsas",
        "preco": 799,
        "imagens": [
            "imagens/produto-19-1.png"
        ]
    },
    {
        "id": 20,
        "nome": "Bolsa Tote Café",
        "categoria": "Bolsas",
        "preco": 649,
        "imagens": [
            "imagens/produto-20-1.png"
        ]
    },
    {
        "id": 21,
        "nome": "Mochila Heritage",
        "categoria": "Mochilas",
        "preco": 849,
        "imagens": [
            "imagens/produto-21-1.png"
        ]
    },
    {
        "id": 22,
        "nome": "Mochila Executive Black",
        "categoria": "Mochilas",
        "preco": 799,
        "imagens": [
            "imagens/produto-22-1.png"
        ]
    }
];
function imagem(img,src){img.onerror=()=>{img.onerror=null;img.src='imagens/placeholder.svg'};img.src=src}
let atual,indice=0;function foto(){imagem(el('fotoGaleria'),atual.imagens[indice]);el('contadorFoto').textContent=`${indice+1} / ${atual.imagens.length}`}
function abrir(p){atual=p;indice=0;el('tituloGaleria').textContent=p.nome;foto();el('galeria').showModal()}
el('anterior').onclick=()=>{indice=(indice+atual.imagens.length-1)%atual.imagens.length;foto()};el('proxima').onclick=()=>{indice=(indice+1)%atual.imagens.length;foto()};el('fecharGaleria').onclick=()=>el('galeria').close();
function filtrar(cat){el('produtos').replaceChildren();document.querySelectorAll('[data-filtro]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filtro===cat));produtos.filter(p=>cat==='Todos'||p.categoria===cat).forEach(p=>{const card=document.createElement('article');card.className='produto';const img=document.createElement('img');img.alt=p.nome+' — abrir galeria';img.tabIndex=0;imagem(img,p.imagens[0]);img.onclick=()=>abrir(p);img.onkeydown=e=>{if(e.key==='Enter')abrir(p)};const h=document.createElement('h3');h.textContent=p.nome;const preco=document.createElement('p');preco.textContent=dinheiro(p.preco);const b=document.createElement('button');b.textContent='Comprar';b.onclick=()=>adicionar(p);card.append(img,h,preco,b);el('produtos').append(card)})}
document.querySelectorAll('[data-filtro]').forEach(b=>b.onclick=()=>filtrar(b.dataset.filtro));filtrar(new URLSearchParams(location.search).get('categoria')||'Todos');
