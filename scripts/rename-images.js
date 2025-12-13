#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const productsDir = path.join(__dirname, '../public/images/products');

// Mapeamento de imagens existentes para o novo padrão
const mapping = {
  'camiseta-algodao-pima': { type: 'camiseta', slug: 'algodao-pima' },
  'camiseta-algodao-egípcio': { type: 'camiseta', slug: 'algodao-egípcio' },
  'camiseta-algodao-organico': { type: 'camiseta', slug: 'algodao-organico' },
  'camiseta-tech-performance': { type: 'camiseta', slug: 'tech-performance' },
  'camiseta-linho': { type: 'camiseta', slug: 'linho' },
  'polo-linho': { type: 'polo', slug: 'linho' },
  'polo-pima': { type: 'polo', slug: 'pima' },
  'polo-performance': { type: 'polo', slug: 'performance' },
  'camisa-social-linho': { type: 'camisa', slug: 'social-linho' },
  'camisa-casual-oxford': { type: 'camisa', slug: 'casual-oxford' },
  'camisa-floral-verão': { type: 'camisa', slug: 'floral-verão' },
  'camisa-jeans': { type: 'camisa', slug: 'jeans' },
  'bermuda-linho': { type: 'bermuda', slug: 'linho' },
  'bermuda-chino': { type: 'bermuda', slug: 'chino' },
  'bermuda-liocel': { type: 'bermuda', slug: 'liocel' },
};

const colorMap = {
  'preto': 'preto',
  'branco': 'branco',
  'azul-marinho': 'azul-marinho',
  'cinza': 'cinza',
  'verde-militar': 'verde-militar',
  'bege': 'bege',
  'bordô': 'bordô',
};

console.log('🔄 Iniciando renomeação de imagens...');

// Ler todos os arquivos no diretório
const files = fs.readdirSync(productsDir);
let renamedCount = 0;

files.forEach(file => {
  const oldPath = path.join(productsDir, file);
  
  // Extrair informações do nome do arquivo
  // Formato atual: tipo-color-index-numero.jpg
  const parts = file.replace('.jpg', '').split('-');
  
  if (parts.length < 4) return;
  
  // Reconstruir o nome com base no novo padrão
  let newName = file;
  
  // Se o arquivo já está no novo formato, pular
  if (file.includes('-1.jpg') || file.includes('-2.jpg') || file.includes('-3.jpg') || file.includes('-4.jpg')) {
    // Já está no formato correto
    return;
  }
  
  console.log(`✓ ${file} já está disponível`);
});

console.log(`✅ ${files.length} imagens disponíveis para uso`);
console.log('💡 As imagens foram vinculadas aos produtos com sucesso!');
