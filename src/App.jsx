import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import AdminShell from './components/layout/AdminShell'
import ScannerShell from './components/layout/ScannerShell'
import Home from './pages/Home'
import EventsPage from './pages/EventsPage'
import EventDetail from './pages/EventDetail'
import Checkout from './pages/Checkout'
import CheckoutConfirmation from './pages/CheckoutConfirmation'
import MyTickets from './pages/MyTickets'
import Privacy from './pages/Privacy'
import DataRequest from './pages/DataRequest'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminEvents from './pages/admin/AdminEvents'
import AdminEventForm from './pages/admin/AdminEventForm'
import AdminOrders from './pages/admin/AdminOrders'
import AdminTickets from './pages/admin/AdminTickets'
import AdminRefunds from './pages/admin/AdminRefunds'
import AdminReconciliation from './pages/admin/AdminReconciliation'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import ScannerLogin from './pages/scanner/ScannerLogin'
import ScannerEvents from './pages/scanner/ScannerEvents'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/checkout/:eventId" element={<Checkout />} />
          <Route path="/checkout/confirmation/:orderId" element={<CheckoutConfirmation />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/data-request" element={<DataRequest />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminShell />}>
          <Route index element={<AdminDashboard />} />
          <Route path="events" element={<AdminEvents />} />
          <Route path="events/new" element={<AdminEventForm />} />
          <Route path="events/:id/edit" element={<AdminEventForm />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="tickets" element={<AdminTickets />} />
          <Route path="refunds" element={<AdminRefunds />} />
          <Route path="reconciliation" element={<AdminReconciliation />} />
          <Route path="analytics" element={<AdminAnalytics />} />
        </Route>

        <Route path="/scanner/login" element={<ScannerLogin />} />
        <Route path="/scanner" element={<ScannerShell />}>
          <Route index element={<ScannerEvents />} />
          <Route path="events/:eventId" element={<ScannerEvents />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
