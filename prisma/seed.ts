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

  const sizes = ['P', 'M', 'G', 'GG'];

  const products = [];
  let idx = 0;

  // Mapear as imagens reais com nomes corretos
  const productImages: any = {
    // CAMISETAS
    'camiseta-algodão-pima': {
      colors: ['preto', 'branco', 'cinza', 'bege', 'bordô'],
      prices: { preto: 119, branco: 119, cinza: 119, bege: 119, bordô: 119 },
      material: 'Algodão Pima',
      type: 'Camiseta Algodão Pima'
    },
    'camiseta-algodão-egípcio': {
      colors: ['branco', 'azul-marinho', 'preto', 'bordô', 'verde-militar'],
      prices: { branco: 139, 'azul-marinho': 139, preto: 139, bordô: 139, 'verde-militar': 139 },
      material: 'Algodão Egípcio',
      type: 'Camiseta Algodão Egípcio'
    },
    'camiseta-algodão-orgânico': {
      colors: ['branco', 'azul-marinho', 'bege', 'cinza', 'preto'],
      prices: { branco: 109, 'azul-marinho': 109, bege: 109, cinza: 109, preto: 109 },
      material: 'Algodão Orgânico',
      type: 'Camiseta Algodão Orgânico'
    },
    'camiseta-linho': {
      colors: ['preto', 'cinza', 'azul-marinho', 'bege', 'verde-militar'],
      prices: { preto: 129, cinza: 129, 'azul-marinho': 129, bege: 129, 'verde-militar': 129 },
      material: 'Linho',
      type: 'Camiseta Linho'
    },
    'camiseta-tech-performance': {
      colors: ['cinza', 'branco', 'bordô', 'azul-marinho', 'verde-militar'],
      prices: { cinza: 149, branco: 149, bordô: 149, 'azul-marinho': 149, 'verde-militar': 149 },
      material: 'Poliamida Tech',
      type: 'Camiseta Tech Performance'
    },

    // POLOS
    'polo-pima': {
      colors: ['preto', 'branco', 'cinza', 'bordô', 'verde-militar'],
      prices: { preto: 149, branco: 149, cinza: 149, bordô: 149, 'verde-militar': 149 },
      material: 'Algodão Pima',
      type: 'Polo Pima'
    },
    'polo-linho': {
      colors: ['preto', 'cinza', 'azul-marinho', 'bege', 'bordô'],
      prices: { preto: 169, cinza: 169, 'azul-marinho': 169, bege: 169, bordô: 169 },
      material: 'Linho',
      type: 'Polo Linho'
    },
    'polo-performance': {
      colors: ['preto', 'branco', 'azul-marinho', 'bege', 'verde-militar'],
      prices: { preto: 159, branco: 159, 'azul-marinho': 159, bege: 159, 'verde-militar': 159 },
      material: 'Poliamida Tech',
      type: 'Polo Performance'
    },

    // CAMISAS
    'camisa-casual-oxford': {
      colors: ['branco', 'bege', 'azul-marinho', 'bordô'],
      prices: { branco: 189, bege: 189, 'azul-marinho': 189, bordô: 189 },
      material: 'Algodão Oxford',
      type: 'Camisa Casual Oxford'
    },
    'camisa-social-linho': {
      colors: ['preto', 'branco', 'verde-militar', 'bege'],
      prices: { preto: 219, branco: 219, 'verde-militar': 219, bege: 219 },
      material: 'Linho',
      type: 'Camisa Social Linho'
    },
    'camisa-jeans': {
      colors: ['cinza', 'preto', 'verde-militar'],
      prices: { cinza: 169, preto: 169, 'verde-militar': 169 },
      material: 'Jeans',
      type: 'Camisa Jeans'
    },
    'camisa-floral-verão': {
      colors: ['azul-marinho', 'bordô', 'cinza', 'preto'],
      prices: { 'azul-marinho': 199, bordô: 199, cinza: 199, preto: 199 },
      material: 'Algodão Estampado',
      type: 'Camisa Floral Verão'
    },

    // BERMUDAS
    'bermuda-linho': {
      colors: ['bordô'],
      prices: { bordô: 129 },
      material: 'Linho',
      type: 'Bermuda Linho'
    },
  };

  // CAMISETAS
  const camisetatypes = [
    { key: 'camiseta-algodão-pima', category: categories.camisetas },
    { key: 'camiseta-algodão-egípcio', category: categories.camisetas },
    { key: 'camiseta-algodão-orgânico', category: categories.camisetas },
    { key: 'camiseta-linho', category: categories.camisetas },
    { key: 'camiseta-tech-performance', category: categories.camisetas },
  ];

  for (const tipo of camisetatypes) {
    const info = productImages[tipo.key];
    for (const color of info.colors) {
      const price = info.prices[color];
      const images = [
        `/images/products/${tipo.key}-${color}-0-1.jpg`,
        `/images/products/${tipo.key}-${color}-0-2.jpg`,
        `/images/products/${tipo.key}-${color}-0-3.jpg`,
        `/images/products/${tipo.key}-${color}-0-4.jpg`,
      ];

      products.push({
        name: `${info.type} ${color.charAt(0).toUpperCase() + color.slice(1).replace('-', ' ')}`,
        slug: `${tipo.key}-${color}-${idx}`,
        description: `Camiseta premium em ${info.material}. Confortável, durável e com excelente acabamento.`,
        price,
        originalPrice: Math.round(price * 1.4),
        images,
        category: [tipo.category],
        sizes,
        colors: ['Preto', 'Branco', 'Cinza', 'Azul Marinho', 'Bege', 'Bordô', 'Verde Militar'],
        materials: [info.material],
        discount: idx < 10 ? 20 : 0,
        featured: idx < 3,
        tags: ['Premium', 'Confortável'],
        sku: `CAM${idx}`,
        weight: 0.2,
      });
      idx++;
    }
  }

  // POLOS
  const polotipos = [
    { key: 'polo-pima', category: categories.polos },
    { key: 'polo-linho', category: categories.polos },
    { key: 'polo-performance', category: categories.polos },
  ];

  for (const tipo of polotipos) {
    const info = productImages[tipo.key];
    for (const color of info.colors) {
      const price = info.prices[color];
      const images = [
        `/images/products/${tipo.key}-${color}-0-1.jpg`,
        `/images/products/${tipo.key}-${color}-0-2.jpg`,
        `/images/products/${tipo.key}-${color}-0-3.jpg`,
        `/images/products/${tipo.key}-${color}-0-4.jpg`,
      ];

      products.push({
        name: `${info.type} ${color.charAt(0).toUpperCase() + color.slice(1).replace('-', ' ')}`,
        slug: `${tipo.key}-${color}-${idx}`,
        description: `Polo elegante em ${info.material}. Gola estruturada com perfeito acabamento.`,
        price,
        originalPrice: Math.round(price * 1.35),
        images,
        category: [tipo.category],
        sizes,
        colors: ['Preto', 'Branco', 'Cinza', 'Azul Marinho', 'Bege', 'Bordô', 'Verde Militar'],
        materials: [info.material],
        discount: idx < 8 ? 15 : 0,
        featured: false,
        tags: ['Elegante', 'Versátil'],
        sku: `POL${idx}`,
        weight: 0.3,
      });
      idx++;
    }
  }

  // CAMISAS
  const camisatipos = [
    { key: 'camisa-casual-oxford', category: categories.camisas },
    { key: 'camisa-social-linho', category: categories.camisas },
    { key: 'camisa-jeans', category: categories.camisas },
    { key: 'camisa-floral-verão', category: categories.camisas },
  ];

  for (const tipo of camisatipos) {
    const info = productImages[tipo.key];
    for (const color of info.colors) {
      const price = info.prices[color];
      const images = [
        `/images/products/${tipo.key}-${color}-0-1.jpg`,
        `/images/products/${tipo.key}-${color}-0-2.jpg`,
        `/images/products/${tipo.key}-${color}-0-3.jpg`,
        `/images/products/${tipo.key}-${color}-0-4.jpg`,
      ];

      products.push({
        name: `${info.type} ${color.charAt(0).toUpperCase() + color.slice(1).replace('-', ' ')}`,
        slug: `${tipo.key}-${color}-${idx}`,
        description: `Camisa sofisticada em ${info.material}. Perfeita para qualquer ocasião.`,
        price,
        originalPrice: Math.round(price * 1.3),
        images,
        category: [tipo.category],
        sizes,
        colors: ['Preto', 'Branco', 'Cinza', 'Azul Marinho', 'Bege', 'Bordô', 'Verde Militar'],
        materials: [info.material],
        discount: idx < 6 ? 10 : 0,
        featured: false,
        tags: ['Social', 'Sofisticada'],
        sku: `CAM${idx}`,
        weight: 0.4,
      });
      idx++;
    }
  }

  // BERMUDAS
  const bermudatipos = [
    { key: 'bermuda-linho', category: categories.bermudas },
  ];

  for (const tipo of bermudatipos) {
    const info = productImages[tipo.key];
    for (const color of info.colors) {
      const price = info.prices[color];
      const images = [
        `/images/products/${tipo.key}-${color}-6-1.jpg`,
        `/images/products/${tipo.key}-${color}-6-2.jpg`,
        `/images/products/${tipo.key}-${color}-6-3.jpg`,
        `/images/products/${tipo.key}-${color}-6-4.jpg`,
      ];

      products.push({
        name: `${info.type} ${color.charAt(0).toUpperCase() + color.slice(1).replace('-', ' ')}`,
        slug: `${tipo.key}-${color}-${idx}`,
        description: `Bermuda confortável em ${info.material}. Ideal para dias quentes.`,
        price,
        originalPrice: Math.round(price * 1.35),
        images,
        category: [tipo.category],
        sizes: ['P', 'M', 'G', 'GG'],
        colors: ['Bordô', 'Azul Marinho', 'Cinza', 'Preto', 'Bege'],
        materials: [info.material],
        discount: 0,
        featured: false,
        tags: ['Confortável', 'Verão'],
        sku: `BERM${idx}`,
        weight: 0.35,
      });
      idx++;
    }
  }

  // CALÇAS (Usando camisetas como placeholder com nomes ajustados)
  const calcasproducts = [
    { name: 'Calça Social Preta Premium', price: 249, material: 'Algodão', color: 'preto' },
    { name: 'Calça Social Cinza Premium', price: 249, material: 'Algodão', color: 'cinza' },
    { name: 'Calça Jeans Azul', price: 189, material: 'Jeans', color: 'azul-marinho' },
    { name: 'Calça Jeans Preta', price: 189, material: 'Jeans', color: 'preto' },
    { name: 'Calça Casual Bege', price: 229, material: 'Algodão', color: 'bege' },
    { name: 'Calça Cargo Verde', price: 239, material: 'Algodão Resistente', color: 'verde-militar' },
    { name: 'Calça Slim Cinza', price: 219, material: 'Algodão Stretch', color: 'cinza' },
    { name: 'Calça Flare Preta', price: 259, material: 'Algodão Premium', color: 'preto' },
    { name: 'Calça Reta Branca', price: 229, material: 'Algodão', color: 'branco' },
    { name: 'Calça Capri Bege', price: 199, material: 'Linho', color: 'bege' },
  ];

  for (const calca of calcasproducts) {
    const baseImg = calca.color === 'azul-marinho' ? 'azul-marinho' : calca.color;
    const images = [
      `/images/products/camiseta-algodão-pima-${baseImg}-0-1.jpg`,
      `/images/products/camiseta-algodão-pima-${baseImg}-0-2.jpg`,
      `/images/products/camiseta-algodão-pima-${baseImg}-0-3.jpg`,
      `/images/products/camiseta-algodão-pima-${baseImg}-0-4.jpg`,
    ];

    products.push({
      name: calca.name,
      slug: `calca-${idx}`,
      description: `Calça confortável em ${calca.material}. Perfeita para uso cotidiano.`,
      price: calca.price,
      originalPrice: Math.round(calca.price * 1.4),
      images,
      category: [categories.calcas],
      sizes: ['P', 'M', 'G', 'GG'],
      colors: ['Preto', 'Cinza', 'Azul Marinho', 'Bege', 'Branco'],
      materials: [calca.material],
      discount: 0,
      featured: false,
      tags: ['Confortável', 'Versátil'],
      sku: `CAL${idx}`,
      weight: 0.6,
    });
    idx++;
  }

  // CASACOS (Usando polos como placeholder com nomes ajustados)
  const casacosproducts = [
    { name: 'Blazer Preto Premium', price: 399, material: 'Lã e Algodão', color: 'preto' },
    { name: 'Blazer Cinza Chumbo', price: 399, material: 'Lã e Algodão', color: 'cinza' },
    { name: 'Jaqueta Social Preta', price: 459, material: 'Lã Premium', color: 'preto' },
    { name: 'Jaqueta Bomber Bege', price: 349, material: 'Algodão Grosso', color: 'bege' },
    { name: 'Casaco Cardigan Azul', price: 299, material: 'Algodão Tricot', color: 'azul-marinho' },
    { name: 'Casaco Lã Verde Militar', price: 449, material: 'Lã Premium', color: 'verde-militar' },
  ];

  for (const casaco of casacosproducts) {
    const baseImg = casaco.color === 'azul-marinho' ? 'azul-marinho' : casaco.color === 'verde-militar' ? 'verde-militar' : casaco.color;
    const images = [
      `/images/products/polo-pima-${baseImg}-0-1.jpg`,
      `/images/products/polo-pima-${baseImg}-0-2.jpg`,
      `/images/products/polo-pima-${baseImg}-0-3.jpg`,
      `/images/products/polo-pima-${baseImg}-0-4.jpg`,
    ];

    products.push({
      name: casaco.name,
      slug: `casaco-${idx}`,
      description: `Casaco elegante em ${casaco.material}. Perfeito para dias frios.`,
      price: casaco.price,
      originalPrice: Math.round(casaco.price * 1.35),
      images,
      category: [categories.casacos],
      sizes: ['P', 'M', 'G', 'GG'],
      colors: ['Preto', 'Cinza', 'Azul Marinho', 'Bege', 'Verde Militar'],
      materials: [casaco.material],
      discount: 0,
      featured: false,
      tags: ['Sofisticado', 'Premium'],
      sku: `CAS${idx}`,
      weight: 1.2,
    });
    idx++;
  }

  // ACESSÓRIOS (Usando camisetas como placeholder)
  const acessoriosproducts = [
    { name: 'Gravata Seda Preta', price: 89, material: 'Seda Italiana', color: 'preto' },
    { name: 'Gravata Seda Bordô', price: 89, material: 'Seda Italiana', color: 'bordô' },
    { name: 'Lenço Bolso Cinza', price: 49, material: 'Linho', color: 'cinza' },
    { name: 'Cinto Couro Preto', price: 129, material: 'Couro Genuíno', color: 'preto' },
    { name: 'Meias Premium Azul', price: 39, material: 'Algodão Premium', color: 'azul-marinho' },
    { name: 'Óculos de Sol Preto', price: 199, material: 'Acetato Premium', color: 'preto' },
    { name: 'Relógio Clássico Preto', price: 299, material: 'Aço Inoxidável', color: 'preto' },
    { name: 'Pulseira Couro Marrom', price: 149, material: 'Couro Legítimo', color: 'bordô' },
    { name: 'Mochila Lona Preta', price: 249, material: 'Lona Premium', color: 'preto' },
    { name: 'Carteira Couro Bege', price: 179, material: 'Couro Genuíno', color: 'bege' },
  ];

  for (const acessorio of acessoriosproducts) {
    const baseImg = acessorio.color === 'azul-marinho' ? 'azul-marinho' : acessorio.color;
    const images = [
      `/images/products/camiseta-algodão-pima-${baseImg}-0-1.jpg`,
      `/images/products/camiseta-algodão-pima-${baseImg}-0-2.jpg`,
      `/images/products/camiseta-algodão-pima-${baseImg}-0-3.jpg`,
      `/images/products/camiseta-algodão-pima-${baseImg}-0-4.jpg`,
    ];

    products.push({
      name: acessorio.name,
      slug: `acessorio-${idx}`,
      description: `${acessorio.name} em ${acessorio.material}. Complemento perfeito para seu visual.`,
      price: acessorio.price,
      originalPrice: Math.round(acessorio.price * 1.3),
      images,
      category: [categories.acessorios],
      sizes: ['Único'],
      colors: ['Preto', 'Branco', 'Cinza', 'Azul Marinho', 'Bege', 'Bordô'],
      materials: [acessorio.material],
      discount: 0,
      featured: false,
      tags: ['Acessório', 'Elegante'],
      sku: `ACES${idx}`,
      weight: 0.1,
    });
    idx++;
  }

  // Criar produtos no banco
  console.log(`📦 Criando ${products.length} produtos...`);
  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log('✅ Seed completo!');
  console.log(`✨ ${products.length} produtos criados com todas as categorias!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
