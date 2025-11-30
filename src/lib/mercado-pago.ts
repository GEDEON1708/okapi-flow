import { MercadoPagoConfig, Preference, Payment } from 'mercadopago';

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN!,
});

export interface CreatePaymentData {
  items: Array<{
    title: string;
    unit_price: number;
    quantity: number;
  }>;
  payer: {
    email: string;
    name?: string;
  };
  back_urls: {
    success: string;
    failure: string;
    pending: string;
  };
  notification_url?: string;
  auto_return?: 'approved';
  external_reference?: string;
}

export async function createPaymentPreference(data: CreatePaymentData) {
  try {
    const preference = new Preference(client);
    
    const response = await preference.create({
      body: {
        items: data.items.map((item, index) => ({
          id: `item-${index}`,
          ...item,
        })),
        payer: {
          email: data.payer.email,
          name: data.payer.name,
        },
        back_urls: data.back_urls,
        auto_return: data.auto_return || 'approved',
        notification_url: data.notification_url,
        external_reference: data.external_reference,
        statement_descriptor: 'OKAPI FLOW',
        payment_methods: {
          excluded_payment_types: [],
          installments: 12,
        },
      },
    });

    return response;
  } catch (error) {
    console.error('Erro ao criar preferência:', error);
    throw error;
  }
}

export async function getPaymentInfo(paymentId: string) {
  try {
    const payment = new Payment(client);
    const response = await payment.get({ id: paymentId });
    return response;
  } catch (error) {
    console.error('Erro ao buscar pagamento:', error);
    throw error;
  }
}

export function getPaymentStatus(status: string): string {
  const statusMap: { [key: string]: string } = {
    approved: 'PAID',
    pending: 'PENDING',
    in_process: 'PROCESSING',
    rejected: 'CANCELLED',
    cancelled: 'CANCELLED',
    refunded: 'REFUNDED',
  };

  return statusMap[status] || 'PENDING';
}
