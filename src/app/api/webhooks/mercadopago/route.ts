import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

// Webhook do Mercado Pago para notificações de pagamento
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    console.log('Webhook recebido:', body);

    // Verificar assinatura (segurança)
    const xSignature = request.headers.get('x-signature');
    const xRequestId = request.headers.get('x-request-id');

    // Validar assinatura do Mercado Pago
    if (xSignature && xRequestId) {
      const isValid = validateSignature(xSignature, xRequestId, body);
      if (!isValid) {
        console.error('Assinatura inválida');
        return NextResponse.json({ error: 'Assinatura inválida' }, { status: 401 });
      }
    }

    // Processar notificação
    if (body.type === 'payment') {
      const paymentId = body.data?.id;

      if (!paymentId) {
        return NextResponse.json({ error: 'Payment ID não encontrado' }, { status: 400 });
      }

      // Buscar informações do pagamento no Mercado Pago
      const paymentInfo = await fetchPaymentInfo(paymentId);

      if (!paymentInfo) {
        return NextResponse.json({ error: 'Pagamento não encontrado' }, { status: 404 });
      }

      // Buscar pedido
      const orderId = paymentInfo.metadata?.order_id;
      if (!orderId) {
        console.error('Order ID não encontrado nos metadados');
        return NextResponse.json({ error: 'Order ID não encontrado' }, { status: 400 });
      }

      const order = await prisma.order.findUnique({
        where: { id: orderId },
      });

      if (!order) {
        console.error('Pedido não encontrado:', orderId);
        return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 });
      }

      // Atualizar status do pedido baseado no status do pagamento
      let newStatus = order.status;

      switch (paymentInfo.status) {
        case 'approved':
          newStatus = 'PAID';
          break;
        case 'pending':
        case 'in_process':
          newStatus = 'PROCESSING';
          break;
        case 'rejected':
        case 'cancelled':
          newStatus = 'CANCELLED';
          break;
        case 'refunded':
          newStatus = 'REFUNDED';
          break;
      }

      // Atualizar pedido
      await prisma.order.update({
        where: { id: orderId },
        data: {
          status: newStatus,
          mercadoPagoId: paymentId.toString(),
        },
      });

      console.log(`Pedido ${orderId} atualizado para ${newStatus}`);

      // Aqui você pode adicionar lógica para:
      // - Enviar email de confirmação
      // - Atualizar estoque
      // - Notificar sistemas de logística
      // - etc.

      if (newStatus === 'PAID') {
        // TODO: Enviar email de confirmação
        console.log(`✅ Pagamento aprovado para pedido ${orderId}`);
      }

      return NextResponse.json({ success: true, status: newStatus });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Erro no webhook:', error);
    return NextResponse.json(
      { error: 'Erro ao processar webhook' },
      { status: 500 }
    );
  }
}

// Validar assinatura do Mercado Pago
function validateSignature(signature: string, requestId: string, body: any): boolean {
  try {
    const secret = process.env.MERCADO_PAGO_WEBHOOK_SECRET || '';
    
    if (!secret) {
      console.warn('MERCADO_PAGO_WEBHOOK_SECRET não configurado');
      return true; // Em desenvolvimento, aceitar sem validação
    }

    const manifest = `id:${body.data?.id};request-id:${requestId};`;
    const hmac = crypto.createHmac('sha256', secret);
    hmac.update(manifest);
    const expectedSignature = hmac.digest('hex');

    return signature === expectedSignature;
  } catch (error) {
    console.error('Erro ao validar assinatura:', error);
    return false;
  }
}

// Buscar informações do pagamento no Mercado Pago
async function fetchPaymentInfo(paymentId: string) {
  try {
    const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;

    const response = await fetch(
      `https://api.mercadopago.com/v1/payments/${paymentId}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      console.error('Erro ao buscar pagamento:', response.status);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao buscar informações do pagamento:', error);
    return null;
  }
}

// Aceitar GET também (para testes do Mercado Pago)
export async function GET(request: Request) {
  return NextResponse.json({ status: 'Webhook ativo' });
}
