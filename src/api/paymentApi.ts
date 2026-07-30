import { PAYMENT_ENDPOINTS } from './endpoints'

export type CreatePaymentResponse = {
  transactionId: string
  status: string
  amount: number
  currency: string
  product: string
  quantity: number
  quantityUnit: 'months' | 'seats'
  unitAmount: number
  seats?: number
  months?: number
  checkoutUrl: string
}

export type PaymentStatusResponse = {
  transactionId: string
  status: string
  amount: number
  currency: string
  paymentMethod?: string
  provider?: string
  providerTransactionId?: string
  reference?: string
  metadata?: Record<string, unknown>
}

export type StoredPaymentResponse = {
  transactionId: string
  status: string
  amount: number
  currency: string
  vpnCode: string
}

export type FreeSubscriptionResponse = {
  transactionId: string
  status: string
  amount: number
  currency: string
  vpnCode: string
}

export type FreeSubscriptionStatusResponse = {
  subscribed: boolean
  vpnCode: string
}

const FALLBACK_ERROR_MESSAGE = 'Unable to process payment request. Please try again.'

const callPaymentApi = async <T>(url: string, token: string, options: RequestInit = {}): Promise<T> => {
  let response: Response

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(options.headers || {}),
      },
    })
  } catch {
    throw new Error(FALLBACK_ERROR_MESSAGE)
  }

  let data: { success?: boolean; message?: string; data?: T }

  try {
    data = (await response.json()) as { success?: boolean; message?: string; data?: T }
  } catch {
    throw new Error(FALLBACK_ERROR_MESSAGE)
  }

  if (!response.ok || !data.success || !data.data) {
    throw new Error(data.message || FALLBACK_ERROR_MESSAGE)
  }

  return data.data
}

export const PREMIUM_PRICE_PER_MONTH = 4
export const MIN_PREMIUM_MONTHS = 3
export const MAX_PREMIUM_MONTHS = 24
export const BUSINESS_PRICE_PER_SEAT = 8
export const MIN_BUSINESS_SEATS = 4
export const MAX_BUSINESS_SEATS = 100
export const MIN_BUSINESS_MONTHS = 3
export const MAX_BUSINESS_MONTHS = 24

export const createPremiumPayment = (token: string, months: number) =>
  callPaymentApi<CreatePaymentResponse>(PAYMENT_ENDPOINTS.create, token, {
    method: 'POST',
    body: JSON.stringify({ product: 'amnezia_premium', quantity: months }),
  })

export const createBusinessPayment = (token: string, seats: number, months: number) =>
  callPaymentApi<CreatePaymentResponse>(PAYMENT_ENDPOINTS.create, token, {
    method: 'POST',
    body: JSON.stringify({ product: 'amnezia_business', seats, months }),
  })

export const getPaymentStatus = (token: string, transactionId: string) =>
  callPaymentApi<PaymentStatusResponse>(PAYMENT_ENDPOINTS.status(transactionId), token)

export const storeCompletedPayment = (token: string, transactionId: string) =>
  callPaymentApi<StoredPaymentResponse>(PAYMENT_ENDPOINTS.store, token, {
    method: 'POST',
    body: JSON.stringify({ transactionId }),
  })

export const subscribeFreePlan = (token: string) =>
  callPaymentApi<FreeSubscriptionResponse>(PAYMENT_ENDPOINTS.freeSubscribe, token, {
    method: 'POST',
    body: JSON.stringify({}),
  })

export const getFreeSubscriptionStatus = (token: string) =>
  callPaymentApi<FreeSubscriptionStatusResponse>(PAYMENT_ENDPOINTS.freeStatus, token)
