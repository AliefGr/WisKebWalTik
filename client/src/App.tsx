import './App.css'
import Dashboard from './components/Dashboard'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import ProfilePage from './components/ProfilePage'
import AccountPage from './pages/AccountPage'
import PropertiesPage from './pages/PropertiesPage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import AccommodationsPage from './pages/AccommodationsPage'
import AccommodationDetail from './pages/AccommodationDetail'
import DestinationsPage from './pages/Destinations/DestinationPage'
import DestinationDetail from './pages/Destinations/DestinationDetail'
import CheckoutPage from './pages/checkout/CheckoutPage'
import BookingsPage from './pages/BookingsPage'
import BookingDetailPage from './pages/BookingDetailPage'
import MyTicketsPage from './pages/MyTicketsPage'
import { PaymentResultPage } from './pages/PaymentResultPage'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/properties" element={<PropertiesPage />} />
                <Route path="/properties/:id" element={<PropertyDetailPage />} />
                <Route path="/accommodations" element={<AccommodationsPage />} />
                <Route path="/accommodations/:id" element={<AccommodationDetail />} />
                <Route path="/destinations" element={<DestinationsPage />} />
                <Route path="/destinations/:id" element={<DestinationDetail />} />

                {/* Protected routes - booking wajib login karena BE butuh Bearer token */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/account" element={<AccountPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/bookings" element={<BookingsPage />} />
                    <Route path="/bookings/:id" element={<BookingDetailPage />} />
                    <Route path="/my-tickets" element={<MyTicketsPage />} />
                    <Route path="/payment/success" element={<PaymentResultPage status="success" />} />
                    <Route path="/payment/failed" element={<PaymentResultPage status="failed" />} />
                    <Route path="/payment/pending" element={<PaymentResultPage status="pending" />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
