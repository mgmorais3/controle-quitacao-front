import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // Rotas que requerem autenticação
//   const protectedRoutes = ['/notificar', '/private'];
  const protectedRoutes = ['/private'];

  // Verificar se a rota atual é protegida
  const isProtectedRoute = protectedRoutes.some(route =>
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    // Verificar se o usuário está autenticado (simulação com cookie)
    const isAuthenticated = request.cookies.get('authenticated')?.value === 'true';

    if (!isAuthenticated) {
      // Redirecionar para login com callback
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
