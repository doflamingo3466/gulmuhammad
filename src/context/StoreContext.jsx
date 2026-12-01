import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { products as seedProducts } from '../data/products';
import { loadStore, saveStore, getCart, saveCart, getSession, setSession, clearSession } from '../services/storage';
const StoreContext = createContext(null);
export function StoreProvider({ children }) {
    const [db, setDb] = useState(() => {
        const saved = loadStore();
        return { ...saved, products: saved.products?.length ? saved.products : seedProducts, coupons: saved.coupons || [], orders: saved.orders || [], users: saved.users || [] };
    });
    const [cart, setCart] = useState(getCart);
    const [session, setUser] = useState(getSession);
    const [appliedCoupon, setAppliedCoupon] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('gm-applied-coupon') || 'null');
        }
        catch {
            return null;
        }
    });
    useEffect(() => saveStore(db), [db]);
    useEffect(() => saveCart(cart), [cart]);
    useEffect(() => localStorage.setItem('gm-applied-coupon', JSON.stringify(appliedCoupon)), [appliedCoupon]);
    const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
    const discountAmount = appliedCoupon ? Math.min(subtotal, subtotal * appliedCoupon.discount / 100) : 0;
    const total = Math.max(0, subtotal - discountAmount);
    const value = useMemo(() => ({
        db, setDb, cart, setCart, session, appliedCoupon, subtotal, discountAmount, total,
        login(user) { setSession(user); setUser(user); },
        logout() { clearSession(); setUser(null); },
        applyCoupon(code) {
            const coupon = db.coupons.find(item => item.code.toUpperCase() === code.trim().toUpperCase() && item.active);
            if (!coupon)
                return { ok: false, message: 'That code is invalid or no longer active.' };
            setAppliedCoupon({ code: coupon.code, discount: Number(coupon.discount) });
            return { ok: true, message: `${coupon.discount}% discount applied.` };
        },
        removeCoupon() { setAppliedCoupon(null); },
        addToCart(product, size) {
            setCart(current => {
                const index = current.findIndex(item => item.id === product.id && item.size === size);
                if (index >= 0)
                    return current.map((item, i) => i === index ? { ...item, qty: item.qty + 1 } : item);
                return [...current, { ...product, size, qty: 1 }];
            });
        },
        updateQty(id, size, qty) { setCart(current => qty < 1 ? current.filter(item => !(item.id === id && item.size === size)) : current.map(item => item.id === id && item.size === size ? { ...item, qty } : item)); },
        removeFromCart(id, size) { setCart(current => current.filter(item => !(item.id === id && item.size === size))); },
        cartCount: cart.reduce((sum, item) => sum + item.qty, 0),
    }), [db, cart, session, appliedCoupon, subtotal, discountAmount, total]);
    return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
