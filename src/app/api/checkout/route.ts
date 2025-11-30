import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { MercadoPagoConfig, Payment, Preference } from 'mercadopago';
import crypto from 'crypto';

// Configurar Mercado Pago
const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN || '',
});

// Função para criptografar dados sensíveis
function encrypt(text: string): string {
  const algorithm = 'aes-256-cbc';
  const key = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'okapi-secret-key', 'salt', 32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return iv.toString('hex') + ':' + encrypted;
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();

    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items,
      subtotal,
      discount,
      discountPercent,
      shipping,
      total,
      paymentMethod,
    } = body;

    // Validações
    if (!customerName || !customerEmail || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Dados incompletos' },
        { status: 400 }
      );
    }

    // Buscar usuário se estiver logado
    let userId = null;
    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
      });
      userId = user?.id || null;
    }

    // Criar pedido no banco
    const order = await prisma.order.create({
      data: {
        userId,
        customerName,
        customerEmail,
        customerPhone: encrypt(customerPhone),
        shippingAddress: encrypt(JSON.stringify(shippingAddress)),
        subtotal,
        discount,
        discountPercent,
        shipping,
        shippingCost: shipping,
        total,
        paymentMethod,
        status: 'PENDING',
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            size: item.size,
            color: item.color,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    // Verificar se as credenciais do Mercado Pago estão configuradas
    const hasValidCredentials = process.env.MERCADO_PAGO_ACCESS_TOKEN && 
                               !process.env.MERCADO_PAGO_ACCESS_TOKEN.includes('TEST-YOUR-ACCESS-TOKEN-HERE');

    if (paymentMethod === 'pix') {
      if (hasValidCredentials) {
        // Criar pagamento PIX real
        const payment = new Payment(client);

        const paymentData = {
          transaction_amount: total,
          description: `Pedido #${order.id.slice(-8)} - Okapi Flow`,
          payment_method_id: 'pix',
          payer: {
            email: customerEmail,
            first_name: customerName.split(' ')[0],
            last_name: customerName.split(' ').slice(1).join(' ') || customerName.split(' ')[0],
          },
          notification_url: `${process.env.NEXTAUTH_URL}/api/webhooks/mercadopago`,
          metadata: {
            order_id: order.id,
          },
        };

        const paymentResponse = await payment.create({ body: paymentData });

        // Salvar dados do PIX
        await prisma.order.update({
          where: { id: order.id },
          data: {
            mercadoPagoId: paymentResponse.id?.toString(),
            pixQrCode: paymentResponse.point_of_interaction?.transaction_data?.qr_code || '',
            pixQrCodeBase64: paymentResponse.point_of_interaction?.transaction_data?.qr_code_base64 || '',
          },
        });

        return NextResponse.json({
          orderId: order.id,
          pixQrCode: paymentResponse.point_of_interaction?.transaction_data?.qr_code,
          pixQrCodeBase64: paymentResponse.point_of_interaction?.transaction_data?.qr_code_base64,
        });
      } else {
        // Sistema simulado para desenvolvimento
        const simulatedQrCode = '00020126580014BR.GOV.BCB.PIX013636430166-c63a-4605-9e11-e5bc7e8b4a8f5204000053039865406' + total.toFixed(2) + '5802BR5925OKAPI FLOW LOJA VIRTUAL6009SAO PAULO61080540901062070503***630467F6';
        const simulatedQrCodeBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';

        // Salvar dados simulados
        await prisma.order.update({
          where: { id: order.id },
          data: {
            mercadoPagoId: `SIMULATED-${order.id}`,
            pixQrCode: simulatedQrCode,
            pixQrCodeBase64: simulatedQrCodeBase64,
          },
        });

        return NextResponse.json({
          orderId: order.id,
          pixQrCode: simulatedQrCode,
          pixQrCodeBase64: simulatedQrCodeBase64,
          isSimulated: true,
        });
      }
    } else {
      if (hasValidCredentials) {
        // Criar preferência real para cartão de crédito
        const preference = new Preference(client);

        const preferenceData = {
          items: order.items.map((item) => ({
            id: item.product.sku,
            title: item.product.name,
            description: `${item.color} - ${item.size}`,
            quantity: item.quantity,
            unit_price: item.price,
            currency_id: 'BRL',
          })),
          payer: {
            name: customerName,
            email: customerEmail,
            phone: {
              number: customerPhone,
            },
          },
          back_urls: {
            success: `${process.env.NEXTAUTH_URL}/order-success?orderId=${order.id}`,
            failure: `${process.env.NEXTAUTH_URL}/checkout?error=payment_failed`,
            pending: `${process.env.NEXTAUTH_URL}/order-success?orderId=${order.id}`,
          },
          auto_return: 'approved' as const,
          notification_url: `${process.env.NEXTAUTH_URL}/api/webhooks/mercadopago`,
          metadata: {
            order_id: order.id,
          },
          shipments: {
            cost: shipping,
            mode: 'not_specified' as const,
          },
        };

        const preferenceResponse = await preference.create({ body: preferenceData });

        await prisma.order.update({
          where: { id: order.id },
          data: {
            mercadoPagoId: preferenceResponse.id,
          },
        });

        return NextResponse.json({
          orderId: order.id,
          initPoint: preferenceResponse.init_point,
          preferenceId: preferenceResponse.id,
        });
      } else {
        // Sistema simulado para desenvolvimento
        const simulatedPreferenceId = `SIMULATED-PREF-${order.id}`;
        
        await prisma.order.update({
          where: { id: order.id },
          data: {
            mercadoPagoId: simulatedPreferenceId,
            status: 'APPROVED', // Simular aprovação automática
          },
        });

        return NextResponse.json({
          orderId: order.id,
          initPoint: `/order-success?orderId=${order.id}`,
          preferenceId: simulatedPreferenceId,
          isSimulated: true,
        });
      }
    }
  } catch (error) {
    console.error('Erro no checkout:', error);
    
    // Se não tem credenciais válidas, mostrar aviso
    if (!process.env.MERCADO_PAGO_ACCESS_TOKEN || 
        process.env.MERCADO_PAGO_ACCESS_TOKEN.includes('TEST-YOUR-ACCESS-TOKEN-HERE')) {
      console.warn('⚠️  MODO SIMULADO: Configure MERCADO_PAGO_ACCESS_TOKEN no .env para pagamentos reais');
    }
    return NextResponse.json(
      { error: 'Erro ao processar pagamento' },
      { status: 500 }
    );
  }
}
