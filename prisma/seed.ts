import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';

// Carregar variáveis de ambiente
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpar dados existentes
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  // Categorias de produtos
  const categories = {
    camisetas: 'Camisetas Premium',
    polos: 'Polos',
    camisas: 'Camisas',
    bermudas: 'Bermudas',
    calcas: 'Calças',
    casacos: 'Casacos & Blazers',
    acessorios: 'Acessórios',
  };

  const colors = ['Preto', 'Branco', 'Azul Marinho', 'Cinza', 'Verde Militar', 'Bege', 'Bordô'];
  const sizes = ['P', 'M', 'G', 'GG'];

  // Array para armazenar os produtos
  const products = [];

  // 1. CAMISETAS PREMIUM (25 produtos)
  const camisetasTypes = [
    { name: 'Algodão Pima', material: 'Algodão Pima Peruano', basePrice: 89, premium: 129 },
    { name: 'Algodão Egípcio', material: 'Algodão Egípcio', basePrice: 99, premium: 149 },
    { name: 'Algodão Orgânico', material: 'Algodão Orgânico', basePrice: 79, premium: 119 },
    { name: 'Tech Performance', material: 'Poliamida Tech', basePrice: 119, premium: 169 },
    { name: 'Linho', material: 'Linho Europeu', basePrice: 109, premium: 159 },
  ];

  for (let i = 0; i < 25; i++) {
    const type = camisetasTypes[i % camisetasTypes.length];
    const colorIndex = i % colors.length;
    const discount = i < 10 ? 30 : i < 15 ? 20 : 0;
    const price = type.basePrice + (i % 2 === 0 ? 0 : 40);
    const originalPrice = discount > 0 ? price / (1 - discount / 100) : price;

    products.push({
      name: `Camiseta ${type.name} ${colors[colorIndex]}`,
      slug: `camiseta-${type.name.toLowerCase().replace(/ /g, '-')}-${colors[colorIndex].toLowerCase().replace(/ /g, '-')}-${i}`,
      description: `Camiseta premium confeccionada em ${type.material}. Design minimalista e corte moderno, perfeita para o dia a dia. Toque macio e alta durabilidade. Sustentável e confortável.`,
      price: Math.round(price),
      originalPrice: Math.round(originalPrice),
      images: [
        `https://res.cloudinary.com/demo/image/upload/sample_${(i % 5) + 1}.jpg`,
        `https://res.cloudinary.com/demo/image/upload/sample_${(i % 5) + 2}.jpg`,
      ],
      category: [categories.camisetas],
      sizes,
      colors: [colors[colorIndex]],
      materials: [type.material],
      discount,
      featured: i < 5,
      tags: ['Sustentável', 'Premium', 'Confortável'],
      sku: `CAM-${String(i + 1).padStart(3, '0')}`,
      weight: 0.2,
    });
  }

  // 2. POLOS (15 produtos)
  const polosTypes = [
    { name: 'Linho', material: 'Linho', basePrice: 149 },
    { name: 'Pima', material: 'Algodão Pima', basePrice: 129 },
    { name: 'Performance', material: 'Poliamida Tech', basePrice: 139 },
  ];

  for (let i = 0; i < 15; i++) {
    const type = polosTypes[i % polosTypes.length];
    const colorIndex = i % colors.length;
    const discount = i < 5 ? 25 : 0;
    const price = type.basePrice + (i % 3 === 0 ? 80 : 50);
    const originalPrice = discount > 0 ? price / (1 - discount / 100) : price;

    products.push({
      name: `Polo ${type.name} ${colors[colorIndex]}`,
      slug: `polo-${type.name.toLowerCase()}-${colors[colorIndex].toLowerCase().replace(/ /g, '-')}-${i}`,
      description: `Polo elegante em ${type.material}. Gola estruturada e modelagem contemporânea. Ideal para ocasiões casuais e semi-formais. Respirável e sofisticado.`,
      price: Math.round(price),
      originalPrice: Math.round(originalPrice),
      images: [
        `https://res.cloudinary.com/demo/image/upload/polo_${(i % 4) + 1}.jpg`,
        `https://res.cloudinary.com/demo/image/upload/polo_${(i % 4) + 2}.jpg`,
      ],
      category: [categories.polos],
      sizes,
      colors: [colors[colorIndex]],
      materials: [type.material],
      discount,
      featured: i < 3,
      tags: ['Elegante', 'Versátil', 'Premium'],
      sku: `POL-${String(i + 1).padStart(3, '0')}`,
      weight: 0.3,
    });
  }

  // 3. CAMISAS (20 produtos)
  const camisasTypes = [
    { name: 'Social Linho', material: 'Linho', basePrice: 299 },
    { name: 'Casual Oxford', material: 'Algodão Oxford', basePrice: 199 },
    { name: 'Floral Verão', material: 'Viscose', basePrice: 229 },
    { name: 'Jeans', material: 'Jeans', basePrice: 189 },
  ];

  for (let i = 0; i < 20; i++) {
    const type = camisasTypes[i % camisasTypes.length];
    const colorIndex = i % colors.length;
    const discount = i < 8 ? 30 : i < 12 ? 15 : 0;
    const price = type.basePrice + (i % 4 === 0 ? 200 : 150);
    const originalPrice = discount > 0 ? price / (1 - discount / 100) : price;

    products.push({
      name: `Camisa ${type.name} ${colors[colorIndex]}`,
      slug: `camisa-${type.name.toLowerCase().replace(/ /g, '-')}-${colors[colorIndex].toLowerCase().replace(/ /g, '-')}-${i}`,
      description: `Camisa ${type.name} em ${type.material}. Costura reforçada e acabamento impecável. Perfeita para diversas ocasiões. Estilo e conforto garantidos.`,
      price: Math.round(price),
      originalPrice: Math.round(originalPrice),
      images: [
        `https://res.cloudinary.com/demo/image/upload/shirt_${(i % 6) + 1}.jpg`,
        `https://res.cloudinary.com/demo/image/upload/shirt_${(i % 6) + 2}.jpg`,
      ],
      category: [categories.camisas],
      sizes,
      colors: [colors[colorIndex]],
      materials: [type.material],
      discount,
      featured: i < 4,
      tags: ['Sofisticada', 'Versátil', 'Premium'],
      sku: `CMS-${String(i + 1).padStart(3, '0')}`,
      weight: 0.35,
    });
  }

  // 4. BERMUDAS (15 produtos)
  const bermudasTypes = [
    { name: 'Linho', material: 'Linho', basePrice: 159 },
    { name: 'Chino', material: 'Algodão Chino', basePrice: 129 },
    { name: 'Liocel', material: 'Liocel', basePrice: 169 },
  ];

  for (let i = 0; i < 15; i++) {
    const type = bermudasTypes[i % bermudasTypes.length];
    const colorIndex = i % colors.length;
    const discount = i < 6 ? 25 : 0;
    const price = type.basePrice + (i % 2 === 0 ? 100 : 90);
    const originalPrice = discount > 0 ? price / (1 - discount / 100) : price;

    products.push({
      name: `Bermuda ${type.name} ${colors[colorIndex]}`,
      slug: `bermuda-${type.name.toLowerCase()}-${colors[colorIndex].toLowerCase().replace(/ /g, '-')}-${i}`,
      description: `Bermuda ${type.name} em ${type.material}. Ajuste perfeito e alta durabilidade. Bolsos funcionais e design moderno. Conforto para o verão.`,
      price: Math.round(price),
      originalPrice: Math.round(originalPrice),
      images: [
        `https://res.cloudinary.com/demo/image/upload/shorts_${(i % 4) + 1}.jpg`,
        `https://res.cloudinary.com/demo/image/upload/shorts_${(i % 4) + 2}.jpg`,
      ],
      category: [categories.bermudas],
      sizes,
      colors: [colors[colorIndex]],
      materials: [type.material],
      discount,
      featured: i < 3,
      tags: ['Confortável', 'Casual', 'Verão'],
      sku: `BER-${String(i + 1).padStart(3, '0')}`,
      weight: 0.4,
    });
  }

  // 5. CALÇAS (10 produtos)
  const calcasTypes = [
    { name: 'Social', material: 'Alfaiataria', basePrice: 199 },
    { name: 'Jeans', material: 'Jeans Premium', basePrice: 179 },
    { name: 'Linho', material: 'Linho', basePrice: 219 },
  ];

  for (let i = 0; i < 10; i++) {
    const type = calcasTypes[i % calcasTypes.length];
    const colorIndex = i % colors.length;
    const discount = i < 4 ? 20 : 0;
    const price = type.basePrice + (i % 2 === 0 ? 160 : 120);
    const originalPrice = discount > 0 ? price / (1 - discount / 100) : price;

    products.push({
      name: `Calça ${type.name} ${colors[colorIndex]}`,
      slug: `calca-${type.name.toLowerCase()}-${colors[colorIndex].toLowerCase().replace(/ /g, '-')}-${i}`,
      description: `Calça ${type.name} em ${type.material}. Modelagem ajustada e acabamento superior. Design contemporâneo e alta qualidade. Elegância e conforto.`,
      price: Math.round(price),
      originalPrice: Math.round(originalPrice),
      images: [
        `https://res.cloudinary.com/demo/image/upload/pants_${(i % 3) + 1}.jpg`,
        `https://res.cloudinary.com/demo/image/upload/pants_${(i % 3) + 2}.jpg`,
      ],
      category: [categories.calcas],
      sizes,
      colors: [colors[colorIndex]],
      materials: [type.material],
      discount,
      featured: i < 2,
      tags: ['Elegante', 'Versátil', 'Premium'],
      sku: `CAL-${String(i + 1).padStart(3, '0')}`,
      weight: 0.6,
    });
  }

  // 6. CASACOS & BLAZERS (8 produtos)
  const casacosTypes = [
    { name: 'Blazer Casual', material: 'Linho Misto', basePrice: 399 },
    { name: 'Jaqueta Jeans', material: 'Jeans', basePrice: 299 },
  ];

  for (let i = 0; i < 8; i++) {
    const type = casacosTypes[i % casacosTypes.length];
    const colorIndex = i % colors.length;
    const discount = i < 3 ? 25 : 0;
    const price = type.basePrice + (i % 2 === 0 ? 300 : 200);
    const originalPrice = discount > 0 ? price / (1 - discount / 100) : price;

    products.push({
      name: `${type.name} ${colors[colorIndex]}`,
      slug: `${type.name.toLowerCase().replace(/ /g, '-')}-${colors[colorIndex].toLowerCase().replace(/ /g, '-')}-${i}`,
      description: `${type.name} premium em ${type.material}. Forro interno e acabamento de alta qualidade. Design sofisticado e atemporal. Perfeito para ocasiões especiais.`,
      price: Math.round(price),
      originalPrice: Math.round(originalPrice),
      images: [
        `https://res.cloudinary.com/demo/image/upload/jacket_${(i % 3) + 1}.jpg`,
        `https://res.cloudinary.com/demo/image/upload/jacket_${(i % 3) + 2}.jpg`,
      ],
      category: [categories.casacos],
      sizes,
      colors: [colors[colorIndex]],
      materials: [type.material],
      discount,
      featured: i < 2,
      tags: ['Sofisticado', 'Premium', 'Elegante'],
      sku: `CAS-${String(i + 1).padStart(3, '0')}`,
      weight: 0.8,
    });
  }

  // 7. ACESSÓRIOS (7 produtos)
  const acessorios = [
    { name: 'Cinto Couro Premium', price: 89, original: 159, discount: 20 },
    { name: 'Cinto Couro Trançado', price: 99, original: 149, discount: 15 },
    { name: 'Meias Premium Kit 3 Pares', price: 29, original: 59, discount: 30 },
    { name: 'Meias Esportivas Kit 5 Pares', price: 39, original: 69, discount: 25 },
    { name: 'Gravata Seda Premium', price: 79, original: 129, discount: 20 },
    { name: 'Lenço Pocket Square', price: 49, original: 89, discount: 15 },
    { name: 'Suspensório Premium', price: 69, original: 119, discount: 20 },
  ];

  acessorios.forEach((item, i) => {
    products.push({
      name: item.name,
      slug: item.name.toLowerCase().replace(/ /g, '-'),
      description: `${item.name} de alta qualidade. Acabamento premium e design elegante. Complemento perfeito para seu visual.`,
      price: item.price,
      originalPrice: item.original,
      images: [
        `https://res.cloudinary.com/demo/image/upload/accessory_${(i % 3) + 1}.jpg`,
      ],
      category: [categories.acessorios],
      sizes: ['Único'],
      colors: ['Preto', 'Marrom'],
      materials: ['Couro Premium'],
      discount: item.discount,
      featured: i < 2,
      tags: ['Acessório', 'Premium', 'Elegante'],
      sku: `ACE-${String(i + 1).padStart(3, '0')}`,
      weight: 0.15,
    });
  });

  // Criar todos os produtos
  console.log(`📦 Criando ${products.length} produtos...`);
  
  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log('✅ Seed concluído com sucesso!');
  console.log(`✨ ${products.length} produtos criados`);
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
