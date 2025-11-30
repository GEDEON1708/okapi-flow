import { PrismaClient } from '@prisma/client';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import https from 'https';

const prisma = new PrismaClient();

// Pexels API - Muito mais fácil de criar conta
const PEXELS_API_KEY = process.env.PEXELS_API_KEY || 'SUA_CHAVE_AQUI';

interface PexelsImage {
  id: number;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
  };
  alt: string;
}

// Função para traduzir e melhorar a query de busca
function buildSearchQuery(productName: string, category: string): string {
  const lowerName = productName.toLowerCase();
  
  // Mapear termos em português para inglês com contexto de moda masculina
  const translations: Record<string, string> = {
    'camisa': 'mens dress shirt fashion',
    'polo': 'mens polo shirt fashion',
    'camiseta': 'mens t-shirt fashion',
    'calça': 'mens pants trousers fashion',
    'jeans': 'mens jeans denim fashion',
    'bermuda': 'mens shorts fashion',
    'short': 'mens athletic shorts',
    'moletom': 'mens hoodie sweatshirt',
    'jaqueta': 'mens jacket fashion',
    'casaco': 'mens coat fashion',
    'blazer': 'mens blazer suit',
    'terno': 'mens suit formal',
    'social': 'formal dress',
    'esporte': 'athletic sportswear',
    'casual': 'casual wear',
    'couro': 'leather',
    'jaqueta de couro': 'mens leather jacket',
    'tênis': 'mens sneakers shoes',
    'sapato': 'mens dress shoes',
    'cinto': 'mens belt leather',
    'meia': 'mens socks',
    'cueca': 'mens underwear',
    'sunga': 'mens swimwear',
    'bone': 'mens cap hat',
    'chapéu': 'mens hat',
    'óculos': 'mens sunglasses',
    'relógio': 'mens watch',
    'carteira': 'mens wallet leather',
    'mochila': 'mens backpack',
    'bolsa': 'mens bag',
  };

  // Tentar encontrar tradução específica
  for (const [pt, en] of Object.entries(translations)) {
    if (lowerName.includes(pt)) {
      return en;
    }
  }

  // Fallback: usar categoria + adicionar contexto de moda masculina
  return `mens ${category} fashion`;
}

// Função para baixar imagem
async function downloadImage(url: string, filepath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      reject(err);
    });
  });
}

// Função para buscar imagens no Pexels
async function searchPexelsImage(query: string): Promise<PexelsImage | null> {
  try {
    const response = await axios.get('https://api.pexels.com/v1/search', {
      params: {
        query,
        per_page: 10, // Buscar 10 para ter variedade
        orientation: 'portrait', // Melhor para produtos
      },
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    });

    if (response.data.photos && response.data.photos.length > 0) {
      // Retornar uma imagem aleatória entre as disponíveis
      const randomIndex = Math.floor(Math.random() * Math.min(10, response.data.photos.length));
      return response.data.photos[randomIndex];
    }

    return null;
  } catch (error) {
    console.error(`Erro ao buscar imagem para "${query}":`, error);
    return null;
  }
}

async function main() {
  console.log('🚀 Iniciando busca de imagens para produtos...\n');

  // Verificar chave da API
  if (PEXELS_API_KEY === 'SUA_CHAVE_AQUI') {
    console.error('❌ ERRO: Configure a chave PEXELS_API_KEY no arquivo .env');
    console.log('\n📝 Instruções SUPER FÁCEIS:');
    console.log('1. Acesse: https://www.pexels.com/api/');
    console.log('2. Clique em "Get Started" (não precisa criar conta!)');
    console.log('3. Preencha nome e email');
    console.log('4. Receba a chave por email instantaneamente');
    console.log('5. Adicione ao .env: PEXELS_API_KEY=sua_chave_aqui\n');
    process.exit(1);
  }

  // Buscar todos os produtos
  const products = await prisma.product.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      category: true,
      images: true,
    },
  });

  console.log(`📦 Encontrados ${products.length} produtos\n`);

  // Criar diretório para imagens se não existir
  const imagesDir = path.join(process.cwd(), 'public', 'images', 'products');
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
  }

  let successCount = 0;
  let errorCount = 0;

  for (const product of products) {
    console.log(`\n🔍 Processando: ${product.name}`);
    
    // Construir query de busca inteligente
    const searchQuery = buildSearchQuery(product.name, product.category[0] || 'fashion');
    console.log(`   Query: "${searchQuery}"`);

    try {
      // Buscar imagem no Pexels
      const image = await searchPexelsImage(searchQuery);
      
      if (!image) {
        console.log('   ⚠️  Nenhuma imagem encontrada');
        errorCount++;
        continue;
      }

      // Preparar array de imagens (4 imagens: large e variações)
      const imageUrls: string[] = [];
      
      // Baixar imagem principal
      const mainImagePath = path.join(imagesDir, `${product.slug}-1.jpg`);
      await downloadImage(image.src.large, mainImagePath);
      imageUrls.push(`/images/products/${product.slug}-1.jpg`);
      console.log('   ✅ Imagem 1 baixada');

      // Para ter múltiplas imagens, vamos buscar mais 3 imagens similares
      for (let i = 2; i <= 4; i++) {
        const additionalImage = await searchPexelsImage(searchQuery);
        if (additionalImage) {
          const imagePath = path.join(imagesDir, `${product.slug}-${i}.jpg`);
          await downloadImage(additionalImage.src.large, imagePath);
          imageUrls.push(`/images/products/${product.slug}-${i}.jpg`);
          console.log(`   ✅ Imagem ${i} baixada`);
          
          // Delay para não sobrecarregar a API
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }

      // Atualizar produto no banco de dados
      await prisma.product.update({
        where: { id: product.id },
        data: { images: imageUrls },
      });

      console.log(`   ✅ Produto atualizado com ${imageUrls.length} imagens`);
      successCount++;

      // Delay entre produtos
      await new Promise(resolve => setTimeout(resolve, 1500));

    } catch (error) {
      console.error(`   ❌ Erro ao processar produto:`, error);
      errorCount++;
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log(`\n✨ Processo concluído!`);
  console.log(`   ✅ Sucesso: ${successCount} produtos`);
  console.log(`   ❌ Erros: ${errorCount} produtos`);
  console.log('\n' + '='.repeat(50) + '\n');

  await prisma.$disconnect();
}

main()
  .catch((error) => {
    console.error('Erro fatal:', error);
    process.exit(1);
  });
