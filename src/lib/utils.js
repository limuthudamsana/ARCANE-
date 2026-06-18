export function formatLKR(amount) {
  return `Rs ${Number(amount).toLocaleString('en-US')}`
}

export function formatEventDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatEventShortDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
}

export function formatEventTime(dateString) {
  const date = new Date(dateString)
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export function formatCountdown(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remaining = seconds % 60
  return `${minutes}:${remaining.toString().padStart(2, '0')}`
}

export function getTicketAvailability(ticket) {
  if (ticket.disabled) return 'Unavailable'
  if (ticket.soldQty >= ticket.totalQty) return 'Sold out'
  if (ticket.totalQty - ticket.soldQty <= 10) return 'Selling fast'
  return 'Available'
}
