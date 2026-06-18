/**
 * Frontend API contracts for the future Node/Express/MongoDB backend.
 * These JSDoc typedefs keep the JavaScript app explicit without forcing
 * a TypeScript migration mid-scope.
 *
 * @typedef {'draft' | 'published' | 'paused' | 'unpublished'} EventStatus
 * @typedef {'issued' | 'valid' | 'used' | 'void'} TicketState
 * @typedef {'pending' | 'completed' | 'failed' | 'cancelled'} OrderStatus
 * @typedef {'admin' | 'gate_staff' | 'operator'} AdminRole
 * @typedef {'Valid' | 'Already Used' | 'Invalid/Forged' | 'Wrong Event'} ScanResult
 *
 * @typedef {Object} Event
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} banner
 * @property {string} venue
 * @property {string} city
 * @property {string} datetime
 * @property {string} category
 * @property {EventStatus} status
 * @property {boolean} featured
 * @property {number} startingPrice
 *
 * @typedef {Object} TicketType
 * @property {string} id
 * @property {string} eventId
 * @property {string} name
 * @property {number} price
 * @property {number} totalQty
 * @property {number} soldQty
 * @property {number} heldQty
 * @property {number} perOrderLimit
 * @property {string} saleWindowStart
 * @property {string} saleWindowEnd
 * @property {boolean} hidden
 * @property {boolean} disabled
 *
 * @typedef {Object} Hold
 * @property {string} id
 * @property {string} ticketTypeId
 * @property {number} qty
 * @property {string} sessionRef
 * @property {string} expiresAt
 *
 * @typedef {Object} Order
 * @property {string} id
 * @property {string} buyerName
 * @property {string} buyerEmail
 * @property {string} buyerPhone
 * @property {number} amount
 * @property {string | null} gatewayRef
 * @property {OrderStatus} status
 * @property {string} idempotencyKey
 * @property {string} createdAt
 *
 * @typedef {Object} Ticket
 * @property {string} id
 * @property {string} orderId
 * @property {string} eventId
 * @property {string} ticketTypeId
 * @property {string} qrToken
 * @property {TicketState} state
 * @property {string | null} usedAt
 * @property {string | null} scannedBy
 *
 * @typedef {Object} ScanLog
 * @property {string} id
 * @property {string | null} ticketId
 * @property {string} eventId
 * @property {string} deviceOrGate
 * @property {ScanResult} result
 * @property {string} timestamp
 * @property {string | null} syncedAt
 *
 * @typedef {Object} AdminUser
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {AdminRole} role
 */

export const apiContractVersion = 'phase-1-frontend'
