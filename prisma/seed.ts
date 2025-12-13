import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpar dados existentes
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  const categories = {
    camisetas: 'Camisetas Premium',
    polos: 'Polos',
    camisas: 'Camisas',
    bermudas: 'Bermudas',
    calcas: 'Calças',
    casacos: 'Casacos & Blazers',
    acessorios: 'Acessórios',
  };

  const colors = ['Preto', 'Branco', 'Azul Marinho', 'Cinza', 'Verde Militar', 'Bege', 'Bordo'];
  const sizes = ['P', 'M', 'G', 'GG'];

  const products = [];
  let idx = 0;

  function getImages(type: string, color: string, id: number): string[] {
    const images = [];
    for (let i = 1; i <= 4; i++) {
      images.push(`/images/products/${type}-${color}-${id}-${i}.jpg`);
    }
    return images;
  }

  // CAMISETAS (25)
  const camisetas = [
    { name: 'Algodão Pima', material: 'Algodão Pima', price: 119 },
    { name: 'Algodão Egipcio', material: 'Algodão Egípcio', price: 139 },
    { name: 'Algodão Organico', material: 'Algodão Orgânico', price: 109 },
    { name: 'Tech Performance', material: 'Poliamida Tech', price: 149 },
    { name: 'Linho', material: 'Linho', price: 129 },
  ];

  for (let t = 0; t < camisetas.length; t++) {
    for (let c = 0; c < 5; c++) {
      const color = colors[(t + c) % colors.length];
      products.push({
        name: `Camiseta ${camisetas[t].name} ${color}`,
        slug: `cam-${t}-${c}-${idx}`,
        description: `Camiseta premium em ${camisetas[t].material}. Confortável e durável.`,
        price: camisetas[t].price,
        originalPrice: Math.round(camisetas[t].price * 1.4),
        images: getImages('camiseta', `${t}-${c}`, idx),
        category: [categories.camisetas],
        sizes,
        colors: colors.slice(0, 5),
        materials: [camisetas[t].material],
        discount: idx < 10 ? 30 : 0,
        featured: idx < 5,
        tags: ['Premium'],
        sku: `CAM${idx}`,
        weight: 0.2,
      });
      idx++;
    }
  }

  // POLOS (15)
  const polos = [
    { name: 'Linho', material: 'Linho', price: 169 },
    { name: 'Pima', material: 'Algodão Pima', price: 149 },
    { name: 'Performance', material: 'Poliamida Tech', price: 159 },
  ];

  for (let t = 0; t < polos.length; t++) {
    for (let c = 0; c < 5; c++) {
      const color = colors[(t + c) % colors.length];
      products.push({
        name: `Polo ${polos[t].name} ${color}`,
        slug: `polo-${t}-${c}-${idx}`,
        description: `Polo elegante em ${polos[t].material}. Gola estruturada.`,
        price: polos[t].price,
        originalPrice: Math.round(polos[t].price * 1.35),
        images: getImages('polo', `${t}-${c}`, idx),
        category: [categories.polos],
        sizes,
        colors: colors.slice(0, 5),
        materials: [polos[t].material],
        discount: idx < 20 ? 25 : 0,
        featured: false,
        tags: ['Elegante'],
        sku: `POL${idx}`,
        weight: 0.3,
      });
      idx++;
    }
  }

  // CAMISAS (15)
  const camisas = [
    { name: 'Social Linho', material: 'Linho', price: 299, cores: 4 },
    { name: 'Casual Oxford', material: 'Algodão Oxford', price: 229, cores: 4 },
    { name: 'Floral Verao', material: 'Viscose', price: 249, cores: 4 },
    { name: 'Jeans', material: 'Jeans', price: 189, cores: 3 },
  ];

  for (let t = 0; t < camisas.length; t++) {
    for (let c = 0; c < camisas[t].cores; c++) {
      const color = colors[(t + c) % colors.length];
      products.push({
        name: `Camisa ${camisas[t].name} ${color}`,
        slug: `camisa-${t}-${c}-${idx}`,
        description: `Camisa ${camisas[t].name} em ${camisas[t].material}. Acabamento impecável.`,
        price: camisas[t].price,
        originalPrice: Math.round(camisas[t].price * 1.3),
        images: getImages('camisa', `${t}-${c}`, idx),
        category: [categories.camisas],
        sizes,
        colors: colors.slice(0, 4),
        materials: [camisas[t].material],
        discount: idx < 28 ? 30 : 0,
        featured: false,
        tags: ['Sofisticada'],
        sku: `CMS${idx}`,
        weight: 0.35,
      });
      idx++;
    }
  }

  // BERMUDAS (12)
  const bermudas = [
    { name: 'Linho', material: 'Linho', price: 179 },
    { name: 'Chino', material: 'Algodão Chino', price: 149 },
    { name: 'Liocel', material: 'Liocel', price: 189 },
  ];

  for (let t = 0; t < bermudas.length; t++) {
    for (let c = 0; c < 4; c++) {
      const color = colors[(t + c) % colors.length];
      products.push({
        name: `Bermuda ${bermudas[t].name} ${color}`,
        slug: `bermuda-${t}-${c}-${idx}`,
        description: `Bermuda ${bermudas[t].name} em ${bermudas[t].material}. Design moderno.`,
        price: bermudas[t].price,
        originalPrice: Math.round(bermudas[t].price * 1.28),
        images: getImages('bermuda', `${t}-${c}`, idx),
        category: [categories.bermudas],
        sizes,
        colors: colors.slice(0, 4),
        materials: [bermudas[t].material],
        discount: idx < 40 ? 25 : 0,
        featured: false,
        tags: ['Verão'],
        sku: `BER${idx}`,
        weight: 0.4,
      });
      idx++;
    }
  }

  // CALÇAS (9)
  const calcas = [
    { name: 'Social', material: 'Alfaiataria', price: 259 },
    { name: 'Jeans', material: 'Jeans Premium', price: 219 },
    { name: 'Linho', material: 'Linho', price: 269 },
  ];

  for (let t = 0; t < calcas.length; t++) {
    for (let c = 0; c < 3; c++) {
      const color = colors[(t + c) % colors.length];
      products.push({
        name: `Calça ${calcas[t].name} ${color}`,
        slug: `calca-${t}-${c}-${idx}`,
        description: `Calça ${calcas[t].name} em ${calcas[t].material}. Modelagem ajustada.`,
        price: calcas[t].price,
        originalPrice: Math.round(calcas[t].price * 1.35),
        images: getImages('calca', `${t}-${c}`, idx),
        category: [categories.calcas],
        sizes,
        colors: colors.slice(0, 3),
        materials: [calcas[t].material],
        discount: idx < 48 ? 20 : 0,
        featured: false,
        tags: ['Elegante'],
        sku: `CAL${idx}`,
        weight: 0.6,
      });
      idx++;
    }
  }

  // CASACOS (6)
  const casacos = [
    { name: 'Blazer Casual', material: 'Linho Misto', price: 499 },
    { name: 'Jaqueta Jeans', material: 'Jeans', price: 399 },
  ];

  for (let t = 0; t < casacos.length; t++) {
    for (let c = 0; c < 3; c++) {
      const color = colors[(t + c) % colors.length];
      products.push({
        name: `${casacos[t].name} ${color}`,
        slug: `casaco-${t}-${c}-${idx}`,
        description: `${casacos[t].name} em ${casacos[t].material}. Design sofisticado.`,
        price: casacos[t].price,
        originalPrice: Math.round(casacos[t].price * 1.4),
        images: getImages('casaco', `${t}-${c}`, idx),
        category: [categories.casacos],
        sizes,
        colors: colors.slice(0, 3),
        materials: [casacos[t].material],
        discount: idx < 54 ? 25 : 0,
        featured: false,
        tags: ['Premium'],
        sku: `CAS${idx}`,
        weight: 0.8,
      });
      idx++;
    }
  }

  // ACESSÓRIOS (7)
  const acessorios = [
    { name: 'Cinto Couro Premium', price: 89, original: 159 },
    { name: 'Cinto Couro Trançado', price: 99, original: 149 },
    { name: 'Meias Premium Kit 3 Pares', price: 29, original: 59 },
    { name: 'Meias Esportivas Kit 5 Pares', price: 39, original: 69 },
    { name: 'Gravata Seda Premium', price: 79, original: 129 },
    { name: 'Lenço Pocket Square', price: 49, original: 89 },
    { name: 'Suspensório Premium', price: 69, original: 119 },
  ];

  for (let i = 0; i < acessorios.length; i++) {
    products.push({
      name: acessorios[i].name,
      slug: `acess-${i}`,
      description: `${acessorios[i].name} de alta qualidade. Acabamento premium.`,
      price: acessorios[i].price,
      originalPrice: acessorios[i].original,
      images: [
        `/images/products/acessorio-${i}-1.jpg`,
        `/images/products/acessorio-${i}-2.jpg`,
      ],
      category: [categories.acessorios],
      sizes: ['Único'],
      colors: ['Preto', 'Marrom'],
      materials: ['Couro Premium'],
      discount: i < 3 ? 20 : 0,
      featured: false,
      tags: ['Acessório'],
      sku: `ACE${i}`,
      weight: 0.15,
    });
  }

  console.log(`📦 Criando ${products.length} produtos...`);

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log('✅ Seed completo!');
  console.log(`✨ ${products.length} produtos criados com múltiplas cores`);
}

main()
  .catch((e) => {
    console.error('❌ Erro:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
