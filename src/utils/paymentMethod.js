export function paymentMethodLabel(method, fallback = '—') {
  return method === 'mobile_money' ? 'Mobile Money' : method?.toUpperCase() || fallback
}
