const itensRemovidos = [];
const carrinho = ['Notebook', 'Teclado', 'Mouse', 'Monitor', 'Abridor' ,'Celular']
console.log(carrinho);
console.table(carrinho);



// inserir um novo valor no inicio do array
carrinho.unshift('Tablet');
console.table(carrinho);

//exclui o primeiro valor do array - CUIDADO
itensRemovidos.push(carrinho.shift());
console.table(carrinho);


//inserir um valor no final do array
carrinho.push('Tablet');
console.table(carrinho);

//excluir o ultimo valor do array - CUIDADO
itensRemovidos.push(carrinho.pop());
console.table(carrinho);

//exclui dois produtos partindo do índice 1
carrinho.splice(1,2);
console.table(carrinho);

//inserir dois produtos partindo do índice 1
carrinho.splice(1,0, 'Teclado', 'Mouse', 'TV', 'Projetor',)
console.table(carrinho)

itensRemovidos.push(carrinho.splice(4,1).join())
console.table(itensRemovidos)

console.table(itensRemovidos)
console.log(carrinho)

//ordenando o array
carrinho.sort();

//montando a lista com o array carrinho
const idCarrinho = document.querySelector('#carrinho')

carrinho.forEach(itemCarrinho => {
    idCarrinho.innerHTML += `
        <li>${itemCarrinho}</li>
    `
})

const idItemRemovido = document.querySelector('#itemRemovido')
let totalItens = 0;

itensRemovidos.forEach(descarte =>{
    idItemRemovido.innerHTML += `
        <li>${descarte}</li>   
        `
        totalItens++;
})

document.querySelector('#totalItens').textContent = `O carrinho tem ${carrinho.length} itens`;

//o totalItens é um outro jeito de fazer a contagem de quantos itens tem no idCarrinho