import {
  events as eventData,
  ticketTypes as baseTicketTypes,
  adminUsers,
  orders as baseOrders,
  tickets as baseTickets,
  scanLogs as baseScanLogs,
} from '../data/mockData'

const cache = {
  events: [...eventData],
  ticketTypes: [...baseTicketTypes],
  orders: [...baseOrders],
  tickets: [...baseTickets],
  scanLogs: [...baseScanLogs],
}

function simulateDelay(value, ms = 150) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

function findOrder(orderId) {
  return cache.orders.find((order) => order.id === orderId)
}

function toIsoOrEmpty(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toISOString()
}

export async function fetchEvents() {
  return simulateDelay([...cache.events])
}

export async function fetchPlatformStats() {
  const soldTickets = cache.ticketTypes.reduce((sum, ticket) => sum + ticket.soldQty, 0)
  const totalInventory = cache.ticketTypes.reduce((sum, ticket) => sum + ticket.totalQty, 0)
  const remainingTickets = cache.ticketTypes.reduce((sum, ticket) => sum + Math.max(0, ticket.totalQty - ticket.soldQty - ticket.heldQty), 0)
  const revenue = cache.orders.reduce((sum, order) => sum + (order.amount || 0), 0)
  const checkIns = cache.scanLogs.filter((entry) => entry.result === 'Valid').length
  const sellOutRate = totalInventory ? Math.round((soldTickets / totalInventory) * 100) : 0

  return simulateDelay([
    {
      label: 'Sold Tickets',
      value: soldTickets,
      suffix: '+',
      description: 'Tickets sold across live Arcane event inventory',
    },
    {
      label: 'Events Hosted',
      value: cache.events.length,
      suffix: '+',
      description: 'Curated nights, galas, rooftops and premium events',
    },
    {
      label: 'Tickets Remaining',
      value: remainingTickets,
      description: 'Available inventory from the trusted API adapter',
    },
    {
      label: revenue > 0 ? 'Revenue Generated' : 'Sell-out Rate',
      value: revenue > 0 ? revenue : sellOutRate,
      prefix: revenue > 0 ? 'Rs ' : '',
      suffix: revenue > 0 ? '' : '%',
      description: revenue > 0 ? `${checkIns} check-ins completed so far` : 'Average ticket sell-through rate',
    },
  ])
}

export async function fetchEventById(eventId) {
  return simulateDelay(cache.events.find((event) => event.id === eventId) || null)
}

export async function fetchTicketTypes(eventId) {
  return simulateDelay(cache.ticketTypes.filter((ticket) => ticket.eventId === eventId))
}

export async function searchEvents({ query, category, dateFilter, priceFilter, sortBy }) {
  let results = [...cache.events]

  if (query) {
    const normalized = query.trim().toLowerCase()
    results = results.filter((event) =>
      [event.title, event.venue, event.city, event.category].some((value) =>
        value.toLowerCase().includes(normalized),
      ),
    )
  }

  if (category && category !== 'All') {
    results = results.filter((event) => event.category === category)
  }

  if (dateFilter && dateFilter !== 'Any date') {
    const now = new Date()
    if (dateFilter === 'Next 30 days') {
      const limit = new Date(now)
      limit.setDate(now.getDate() + 30)
      results = results.filter((event) => new Date(event.datetime) <= limit)
    }
    if (dateFilter === 'July') {
      results = results.filter((event) => new Date(event.datetime).getMonth() === 6)
    }
    if (dateFilter === 'August') {
      results = results.filter((event) => new Date(event.datetime).getMonth() === 7)
    }
  }

  if (priceFilter && priceFilter !== 'Any price') {
    if (priceFilter === 'Under Rs 8,000') {
      results = results.filter((event) => event.startingPrice < 8000)
    }
    if (priceFilter === 'Rs 8,000+') {
      results = results.filter((event) => event.startingPrice >= 8000)
    }
  }

  if (sortBy === 'Price') {
    results.sort((a, b) => a.startingPrice - b.startingPrice)
  } else {
    results.sort((a, b) => new Date(a.datetime) - new Date(b.datetime))
  }

  return simulateDelay(results)
}

export async function createOrder(payload) {
  const ticket = cache.ticketTypes.find((item) => item.id === payload.ticketTypeId)
  const orderId = `ORD-${Date.now()}`
  const newOrder = {
    id: orderId,
    buyerName: payload.buyerName,
    buyerEmail: payload.buyerEmail,
    buyerPhone: payload.buyerPhone,
    eventId: payload.eventId,
    ticketTypeId: payload.ticketTypeId,
    qty: payload.qty,
    amount: ticket ? ticket.price * payload.qty : 0,
    gatewayRef: null,
    status: 'pending',
    idempotencyKey: payload.idempotencyKey || `idem-${orderId}`,
    paymentStatus: 'pending',
    emailStatus: 'pending',
    createdAt: new Date().toISOString(),
  }
  cache.orders.unshift(newOrder)
  return simulateDelay(newOrder)
}

export async function completeOrder(orderId) {
  const order = findOrder(orderId)
  if (!order) return simulateDelay(null)

  order.status = 'completed'
  order.paymentStatus = 'paid'
  order.emailStatus = 'sent'
  order.gatewayRef = `PAY-${Math.random().toString(36).slice(2, 10).toUpperCase()}`

  const ticketCount = order.qty || 1
  const generatedTickets = []
  for (let index = 0; index < ticketCount; index += 1) {
    const ticketId = `TKT-${Date.now()}-${index}`
    const qrToken = `QR-${Math.random().toString(36).slice(2, 12).toUpperCase()}`
    const ticket = {
      id: ticketId,
      orderId: order.id,
      eventId: order.eventId,
      ticketTypeId: order.ticketTypeId,
      qrToken,
      state: 'issued',
      usedAt: null,
      scannedBy: null,
    }
    cache.tickets.push(ticket)
    generatedTickets.push(ticket)
  }

  return simulateDelay({ ...order, tickets: generatedTickets })
}

export async function fetchOrder(orderId) {
  const order = findOrder(orderId)
  if (!order) return simulateDelay(null)

  const tickets = cache.tickets.filter((ticket) => ticket.orderId === orderId)
  return simulateDelay({ ...order, tickets })
}

export async function fetchMyTickets({ buyerEmail, buyerPhone, reference }) {
  const matches = cache.orders.filter((order) => {
    const emailMatch = buyerEmail ? order.buyerEmail.toLowerCase() === buyerEmail.toLowerCase() : true
    const phoneMatch = buyerPhone ? order.buyerPhone.includes(buyerPhone) : true
    const referenceMatch = reference ? order.id.toLowerCase() === reference.toLowerCase() : true
    return emailMatch && phoneMatch && referenceMatch
  })
  const result = matches.map((order) => ({
    ...order,
    tickets: cache.tickets.filter((ticket) => ticket.orderId === order.id),
  }))
  return simulateDelay(result)
}

export async function resendTickets(orderId) {
  const order = findOrder(orderId)
  if (!order) return simulateDelay(null)
  order.emailStatus = 'resent'
  return simulateDelay({ success: true, emailStatus: 'resent' })
}

export async function adminLogin({ email, password }) {
  const user = adminUsers.find((userItem) => userItem.email === email && password === 'Arcane123')
  return simulateDelay(user || null)
}

export async function fetchAdminMetrics() {
  const eventCount = cache.events.length
  const ticketCount = cache.tickets.length
  const revenue = cache.orders.reduce((sum, order) => sum + (order.amount || 0), 0)
  const scannedCount = cache.scanLogs.filter((entry) => entry.result === 'Valid').length
  const remainingInventory = cache.ticketTypes.reduce((sum, ticket) => sum + Math.max(0, ticket.totalQty - ticket.soldQty - ticket.heldQty), 0)
  const duplicateCount = cache.scanLogs.filter((entry) => entry.result === 'Already Used').length
  const noShows = Math.max(0, ticketCount - scannedCount)
  return simulateDelay({ eventCount, ticketCount, revenue, scannedCount, remainingInventory, duplicateCount, noShows })
}

export async function fetchAdminEvents() {
  return simulateDelay([...cache.events])
}

export async function saveAdminEvent(event) {
  if (event.id) {
    const index = cache.events.findIndex((item) => item.id === event.id)
    if (index >= 0) {
      cache.events[index] = { ...cache.events[index], ...event }
      return simulateDelay(cache.events[index])
    }
  }
  const nextId = `E-${Date.now()}`
  const newEvent = { ...event, id: nextId, featured: false, status: event.status || 'draft' }
  cache.events.unshift(newEvent)
  return simulateDelay(newEvent)
}

export async function saveAdminTicketTypes(eventId, ticketTypes) {
  cache.ticketTypes = cache.ticketTypes.filter((ticket) => ticket.eventId !== eventId)
  const normalized = ticketTypes.map((ticket, index) => ({
    id: ticket.id || `TT-${Date.now()}-${index}`,
    eventId,
    name: ticket.name || 'General Entry',
    price: Number(ticket.price) || 0,
    totalQty: Number(ticket.totalQty) || 0,
    soldQty: Number(ticket.soldQty) || 0,
    heldQty: Number(ticket.heldQty) || 0,
    perOrderLimit: Number(ticket.perOrderLimit) || 1,
    saleWindowStart: toIsoOrEmpty(ticket.saleWindowStart),
    saleWindowEnd: toIsoOrEmpty(ticket.saleWindowEnd),
    hidden: Boolean(ticket.hidden),
    disabled: Boolean(ticket.disabled),
  }))
  cache.ticketTypes.push(...normalized)

  const event = cache.events.find((item) => item.id === eventId)
  if (event && normalized.length) {
    const visiblePrices = normalized.filter((ticket) => !ticket.hidden).map((ticket) => ticket.price)
    event.startingPrice = visiblePrices.length ? Math.min(...visiblePrices) : normalized[0].price
  }

  return simulateDelay(normalized)
}

export async function fetchAdminOrders() {
  return simulateDelay([...cache.orders])
}

export async function fetchAdminTickets() {
  return simulateDelay([...cache.tickets])
}

export async function fetchAdminRefunds() {
  return simulateDelay([
    { id: 'RF-001', orderId: 'ORD-1', amount: 'Rs 5,000', status: 'Pending', reason: 'Customer request' },
  ])
}

export async function fetchAdminReconciliation() {
  return simulateDelay(cache.events.map((event) => ({
    eventId: event.id,
    title: event.title,
    issued: cache.tickets.filter((ticket) => ticket.eventId === event.id).length,
    scanned: cache.scanLogs.filter((scan) => scan.eventId === event.id && scan.result === 'Valid').length,
    noShows: Math.max(0, cache.tickets.filter((ticket) => ticket.eventId === event.id).length - cache.scanLogs.filter((scan) => scan.eventId === event.id && scan.result === 'Valid').length),
    duplicates: cache.scanLogs.filter((scan) => scan.eventId === event.id && scan.result === 'Already Used').length,
  })))
}

export async function fetchAdminAnalytics() {
  return simulateDelay({
    weeklySales: 28,
    revenue: cache.orders.reduce((sum, order) => sum + (order.amount || 0), 0),
    averageOrder: cache.orders.length ? Math.round(cache.orders.reduce((sum, order) => sum + (order.amount || 0), 0) / cache.orders.length) : 0,
    topCategory: 'Rooftop',
  })
}

export async function fetchScannerEvents() {
  return simulateDelay(cache.events.filter((event) => event.status === 'published'))
}

export async function scanTicket(eventId, qrToken, { offline } = {}) {
  const ticket = cache.tickets.find((item) => item.qrToken === qrToken)
  const now = new Date().toISOString()

  if (offline) {
    return simulateDelay({ status: 'offline', message: 'Scan cached for offline synchronization.', ticket: null })
  }

  if (!ticket) {
    cache.scanLogs.push({ id: `SL-${Date.now()}`, ticketId: null, eventId, deviceOrGate: 'Offline Scanner', result: 'Invalid/Forged', timestamp: now, syncedAt: null })
    return simulateDelay({ status: 'invalid', message: 'Invalid or forged ticket.', ticket: null })
  }

  if (ticket.eventId !== eventId) {
    cache.scanLogs.push({ id: `SL-${Date.now()}`, ticketId: ticket.id, eventId, deviceOrGate: 'Gate Scanner', result: 'Wrong Event', timestamp: now, syncedAt: now })
    return simulateDelay({ status: 'wrong-event', message: 'Ticket belongs to a different event.', ticket })
  }

  if (ticket.state === 'used') {
    cache.scanLogs.push({ id: `SL-${Date.now()}`, ticketId: ticket.id, eventId, deviceOrGate: 'Gate Scanner', result: 'Already Used', timestamp: now, syncedAt: now })
    return simulateDelay({ status: 'already-used', message: 'Ticket already admitted.', ticket })
  }

  ticket.state = 'used'
  ticket.usedAt = now
  ticket.scannedBy = 'Gate Scanner'
  cache.scanLogs.push({ id: `SL-${Date.now()}`, ticketId: ticket.id, eventId, deviceOrGate: 'Gate Scanner', result: 'Valid', timestamp: now, syncedAt: now })
  return simulateDelay({ status: 'valid', message: 'Valid ticket. Admit guest.', ticket })
}

const SCANNER_QUEUE_KEY = 'arcane-scanner-queue'

export function loadScannerQueue() {
  try {
    const stored = window.localStorage.getItem(SCANNER_QUEUE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function saveScannerQueue(queue) {
  try {
    window.localStorage.setItem(SCANNER_QUEUE_KEY, JSON.stringify(queue))
  } catch {
    // ignore local storage failures
  }
}

export async function syncScannerQueue(queue) {
  const synced = queue.map((item) => ({ ...item, syncedAt: new Date().toISOString() }))
  saveScannerQueue([])
  return simulateDelay(synced, 400)
}
