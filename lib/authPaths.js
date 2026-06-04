export const AUTH_PATHS = ['/login', '/register', '/admin/login', '/rider/login'];

export const isAuthPage = (pathname) =>
  AUTH_PATHS.some((p) => pathname === p || pathname?.startsWith(`${p}/`));

export const isCustomerAuthPage = (pathname) =>
  pathname === '/login' || pathname === '/register';
