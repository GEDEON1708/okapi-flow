import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkImages() {
  console.log('🔍 Verificando status das imagens dos produtos...\n');

  const allProducts = await prisma.product.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      images: true,
    },
  });

  const withImages = allProducts.filter(p => p.images && p.images.length > 0);
  const withoutImages = allProducts.filter(p => !p.images || p.images.length === 0);

  console.log(`📊 RESULTADO DA VERIFICAÇÃO:`);
  console.log(`   Total de produtos: ${allProducts.length}`);
  console.log(`   ✅ Com imagens: ${withImages.length} (${((withImages.length/allProducts.length)*100).toFixed(1)}%)`);
  console.log(`   ❌ Sem imagens: ${withoutImages.length} (${((withoutImages.length/allProducts.length)*100).toFixed(1)}%)`);

  if (withoutImages.length > 0) {
    console.log('\n🚨 Produtos sem imagens:');
    withoutImages.forEach((p, index) => {
      console.log(`   ${index + 1}. ${p.name} (${p.slug})`);
    });
  }

  // Verificar produtos com poucas imagens (menos de 3)
  const withFewImages = withImages.filter(p => p.images.length < 3);
  
  if (withFewImages.length > 0) {
    console.log(`\n⚠️ Produtos com poucas imagens (< 3): ${withFewImages.length}`);
    withFewImages.forEach((p, index) => {
      console.log(`   ${index + 1}. ${p.name}: ${p.images.length} imagem(ns)`);
    });
  }

  await prisma.$disconnect();
}

checkImages().catch(console.error);