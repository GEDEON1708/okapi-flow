import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const minPrice = parseFloat(searchParams.get('minPrice') || '0');
    const maxPrice = parseFloat(searchParams.get('maxPrice') || '999999');

    if (query.length < 2) {
      return NextResponse.json({ products: [] });
    }

    const products = await prisma.product.findMany({
      where: {
        AND: [
          {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
              { tags: { hasSome: [query.toLowerCase()] } },
            ],
          },
          category ? { category: { has: category } } : {},
          {
            price: {
              gte: minPrice,
              lte: maxPrice,
            },
          },
          { inStock: true },
        ],
      },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        images: true,
        category: true,
      },
      take: 20,
      orderBy: {
        featured: 'desc',
      },
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error('Erro na busca de produtos:', error);
    return NextResponse.json({ products: [] }, { status: 500 });
  }
}
