const backend = (process.env.HUBIN_BACKEND_URL || 'http://localhost:3001').replace(/\/$/, '');
export default { async rewrites() { return [{ source: '/api/hubin/:path*', destination: `${backend}/v1/:path*` }, { source: '/hubin-public/:file', destination: `${backend}/uploads/:file` }]; } };
