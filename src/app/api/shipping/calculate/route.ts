import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const cep = searchParams.get('cep');
    const weight = parseFloat(searchParams.get('weight') || '0.3');

    if (!cep || cep.length !== 8) {
      return NextResponse.json({ error: 'CEP inválido' }, { status: 400 });
    }

    // Validar CEP via ViaCEP
    const cepResponse = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const cepData = await cepResponse.json();

    if (cepData.erro) {
      return NextResponse.json({ error: 'CEP não encontrado' }, { status: 404 });
    }

    // Calcular frete baseado na região (simulação)
    // Em produção, você usaria APIs dos Correios ou transportadoras
    const state = cepData.uf;
    let basePrice = 15;
    let days = 5;

    // Ajustar preço por estado
    const statePrices: Record<string, { price: number; days: number }> = {
      'SP': { price: 12, days: 3 },
      'RJ': { price: 15, days: 4 },
      'MG': { price: 18, days: 5 },
      'RS': { price: 25, days: 7 },
      'SC': { price: 22, days: 6 },
      'PR': { price: 20, days: 5 },
      'BA': { price: 28, days: 8 },
      'CE': { price: 30, days: 9 },
      'PE': { price: 30, days: 9 },
      'DF': { price: 20, days: 5 },
      'GO': { price: 22, days: 6 },
      'ES': { price: 18, days: 5 },
    };

    if (statePrices[state]) {
      basePrice = statePrices[state].price;
      days = statePrices[state].days;
    } else {
      basePrice = 35;
      days = 10;
    }

    // Ajustar por peso
    const weightFactor = Math.ceil(weight / 0.5);
    const finalPrice = basePrice * weightFactor;

    // Frete grátis acima de R$ 299 (você precisa passar o subtotal)
    const subtotal = parseFloat(searchParams.get('subtotal') || '0');
    const shippingPrice = subtotal >= 299 ? 0 : finalPrice;

    return NextResponse.json({
      price: shippingPrice,
      days,
      address: {
        city: cepData.localidade,
        state: cepData.uf,
        neighborhood: cepData.bairro,
      },
      freeShipping: shippingPrice === 0,
    });
  } catch (error) {
    console.error('Erro ao calcular frete:', error);
    return NextResponse.json({ error: 'Erro ao calcular frete' }, { status: 500 });
  }
}
