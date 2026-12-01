const KEY = 'gm-atelier-v2';
const seed = { products: null, users: [], orders: [], coupons: [{ code: 'ATELIER15', discount: 15, active: true }], reviews: [], ribbon: { active: true, text: '15% OFF YOUR FIRST GOODYEAR-WELTED PAIR', code: 'ATELIER15' } };
export function loadStore() { try {
    return { ...seed, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
}
catch {
    return { ...seed };
} }
export function saveStore(data) { localStorage.setItem(KEY, JSON.stringify(data)); }
export function getSession() { try {
    return JSON.parse(localStorage.getItem('gm-session') || 'null');
}
catch {
    return null;
} }
export function setSession(user) { localStorage.setItem('gm-session', JSON.stringify(user)); }
export function clearSession() { localStorage.removeItem('gm-session'); }
export function getCart() { try {
    return JSON.parse(localStorage.getItem('gm-cart') || '[]');
}
catch {
    return [];
} }
export function saveCart(cart) { localStorage.setItem('gm-cart', JSON.stringify(cart)); }
