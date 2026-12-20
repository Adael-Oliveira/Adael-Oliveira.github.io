// Cardápio de demonstração. Para cada prato: um modelo 3D (.glb) e uma foto (.jpg) em modelos/.
// O "id" vira o link do QR Code: .../cardapio-3d/?prato=ID
// Os modelos estão em metros (tamanho real). "escala" (opcional) reduz um prato muito grande na RA do cartaz.
const RESTAURANTE = {
  nome: 'Café Demonstração',
  frase: 'Veja cada prato em 3D e coloque na sua mesa antes de pedir.',
};

const PRATOS = [
  { id:'bolo-chocolate-morango', cat:'Doces', nome:'Bolo de chocolate com morango', preco:'R$ 18,90',
    desc:'Bolo de chocolate com cobertura cremosa e morangos frescos por cima.',
    modelo:'modelos/strawberry_chocolate_cake.glb', foto:'modelos/strawberry_chocolate_cake.jpg' },
  { id:'bolo-cenoura', cat:'Doces', nome:'Bolo de cenoura', preco:'R$ 14,90',
    desc:'Bolo de cenoura fofinho com cobertura, feito na casa.',
    modelo:'modelos/carrot_cake.glb', foto:'modelos/carrot_cake.jpg' },
  { id:'croissant', cat:'Padaria', nome:'Croissant amanteigado', preco:'R$ 9,50',
    desc:'Massa folhada, crocante por fora e macia por dentro.',
    modelo:'modelos/croissant.glb', foto:'modelos/croissant.jpg' },
  { id:'paes-hamburguer', cat:'Padaria', nome:'Pão de hambúrguer artesanal', preco:'R$ 6,00',
    desc:'Pão macio de fermentação natural, assado no dia. Preço por unidade.',
    modelo:'modelos/hamburger_buns.glb', foto:'modelos/hamburger_buns.jpg' },
  { id:'cha-da-casa', cat:'Bebidas', nome:'Chá da casa', preco:'R$ 12,00',
    desc:'Servido no bule, com xícaras de porcelana para duas pessoas.',
    modelo:'modelos/tea_set_01.glb', foto:'modelos/tea_set_01.jpg', escala:.45 }, // o jogo completo tem 92 cm: na RA do cartaz aparece reduzido
];
