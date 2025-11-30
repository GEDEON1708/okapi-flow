import { CartItem, ShippingOption } from '@/types';

export async function calculateShipping(
  cep: string,
  products: CartItem[],
  total: number
): Promise<ShippingOption[]> {
  // Peso total em kg
  const weight = products.reduce((sum, item) => sum + (item.weight * item.quantity), 0);
  
  const options: ShippingOption[] = [
    {
      name: 'Econômica',
      price: total > 299 ? 0 : 15.90,
      days: '7-12 dias úteis',
      free: total > 299
    },
    {
      name: 'Padrão', 
      price: total > 299 ? 0 : 23.90,
      days: '5-8 dias úteis',
      free: total > 299
    },
    {
      name: 'Expressa',
      price: total > 499 ? 0 : 35.90, 
      days: '2-3 dias úteis',
      free: total > 499
    }
  ];
  
  return options;
}

export function validateCEP(cep: string): boolean {
  const cleanCep = cep.replace(/\D/g, '');
  return cleanCep.length === 8;
}

export async function getCEPInfo(cep: string) {
  const cleanCep = cep.replace(/\D/g, '');
  
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
    const data = await response.json();
    
    if (data.erro) {
      throw new Error('CEP não encontrado');
    }
    
    return {
      street: data.logradouro,
      neighborhood: data.bairro,
      city: data.localidade,
      state: data.uf,
      zipCode: cleanCep,
    };
  } catch (error) {
    throw new Error('Erro ao buscar CEP');
  }
}
