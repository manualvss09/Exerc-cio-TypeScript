import { contaEstoque, Produto } from "./src/exercicios/agrupar-estoque";
import { buscarPorId } from "./src/exercicios/busca-id";
import { calculoDesconto } from "./src/exercicios/calculo-desconto";
import { pegarUsuario, User } from "./src/exercicios/filtro-usuarios";


const users: User[] = [
  {
    id: 1,
    nome: "Ana",
    email: "ana@gmail.com",
  },
];

interface Fruta {
  id: number;
  nome: string;
}
const frutas: Fruta[] = [
  {
    id: 1,
    nome: "Banana",
  },
  {
    id: 2,
    nome: "Maçã",
  },
];

const produtos: Produto[] = [
  { categoria: "ROUPA", quantidade: 2 },
  { categoria: "TECNOLOGIA", quantidade: 3 },
  { categoria: "TECNOLOGIA", quantidade: 3 },
  { categoria: "ROUPA", quantidade: 3 },
  { categoria: "LIMPEZA", quantidade: 3 },
];

console.clear();

console.log("Executanto exercícios: \n");

console.log(
  "Exercicios 1)Calcular desconto:  \n",
  calculoDesconto(4000, "Eletronicos")
);

console.log("Executanto o filtro: \n");

console.log("Exercicios 2) Filtro usuarios: \n", pegarUsuario(users));

console.log("Exercicios 3) Agrupador de Estoque: \n", contaEstoque(produtos));

console.log("Exercicios 4) Busca por ID : \n", buscarPorId(users, 1));
console.log("Exercicios 4) Busca por ID : \n", buscarPorId(frutas, 1));

console.log(mensagemStatus(Status.Pendente));

console.log(mensagemStatus(Status.Enviado));

console.log(mensagemStatus(Status.Entregue));
