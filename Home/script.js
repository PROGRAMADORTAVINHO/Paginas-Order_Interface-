const drinksData = [
    {
        name: "Cerveja Pilsen",
        img: "https://images.unsplash.com/photo-1608270586620-248524c67de9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400",
        history: "A cerveja Pilsen nasceu na cidade de Plzen, na República Tcheca, em 1842. É conhecida pelo seu sabor leve e refrescante.",
        alcool: "4,5%",
        quantidade: "355ml",
        ingredients: "Água, malte, lúpulo, levedura",
        price: "R$ 8,50"
    },
    {
        name: "Vinho Tinto",
        img: "https://images.unsplash.com/photo-1506377872008-6645d6ceee89?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        history: "O vinho tinto é feito a partir de uvas tintas fermentadas. Possui sabor marcante, sendo apreciado em todo o mundo.",
        alcool: "13%",
        quantidade: "750ml",
        ingredients: "Uvas tintas, sulfitos",
        price: "R$ 45,00"
    },
    {
        name: "Whisky Nacional",
        img: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        history: "Whisky produzido no Brasil, com característica marcante e notas amadeiradas.",
        alcool: "38%",
        quantidade: "1L",
        ingredients: "Malte, cereais, água",
        price: "R$ 85,00"
    },
    {
        name: "Vodka Premium",
        img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        history: "Vodka de alta qualidade destilada várias vezes para máxima pureza e suavidade.",
        alcool: "40%",
        quantidade: "1L",
        ingredients: "Água, álcool de cereais",
        price: "R$ 65,00"
    },
    {
        name: "Gin Artesanal",
        img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        history: "Gin artesanal com blend de botânicos, resultando em sabor fresco e refinado.",
        alcool: "38%",
        quantidade: "750ml",
        ingredients: "Zimbro, álcool, botânicos",
        price: "R$ 75,00"
    },
    {
        name: "Cachaça Especial",
        img: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        history: "Cachaça artesanal, armazenada em barris de madeira para paladar equilibrado.",
        alcool: "39%",
        quantidade: "700ml",
        ingredients: "Caldo de cana fermentado",
        price: "R$ 35,00"
    }
];

// Seletores do modal
const drinkDivs = document.querySelectorAll('.drink');
const modal = document.getElementById('modalDrink');
const modalImg = document.querySelector('.modal-img');
const modalTitle = document.querySelector('.modal-title');
const modalHistory = document.querySelector('.modal-history');
const modalAlcool = document.querySelector('.modal-alcool span');
const modalQuantidade = document.querySelector('.modal-quantidade span');
const modalIngredients = document.querySelector('.modal-ingredients');
const modalPrice = document.querySelector('.modal-price');
const closeBtn = document.getElementById('closeModal');

// Abrir modal com dados do drink clicado
drinkDivs.forEach((div, idx) => {
    div.addEventListener('click', () => {
        const data = drinksData[idx];
        modalImg.src = data.img;
        modalTitle.textContent = data.name;
        modalHistory.textContent = data.history;
        modalAlcool.textContent = data.alcool;
        modalQuantidade.textContent = data.quantidade;
        modalIngredients.textContent = data.ingredients;
        modalPrice.textContent = data.price;
        modal.style.display = 'flex';
    });
});

// Fechar modal
closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };
