export const basePath = '/3d-company-profile';

export function withBasePath(path = '/') {
  if (path === '/') return `${basePath}/`;
  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}
