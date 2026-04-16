import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Signup from './pages/Signup';
import Otp from './pages/Otp';
import Restore from './pages/Restore';
import Login from './pages/Login';
import ResetPassword from './pages/ResetPassword';
import MyListings from './pages/MyListings';
import AddListing from './pages/AddListing';
import CarDetails from './pages/CarDetails';
import UploadPhotos from './pages/UploadPhotos';
import LocationDetails from './pages/LocationDetails';
import ReviewListing from './pages/ReviewListing';
import ListingSuccess from './pages/ListingSuccess';
import MyBookings from './pages/MyBookings';
import JourneyComplete from './pages/JourneyComplete';
import PostTripFeedback from './pages/PostTripFeedback';
import AdminDashboard from './pages/AdminDashboard';
import SetRates from './pages/SetRates';
import SetAvailability from './pages/SetAvailability';
import SetRules from './pages/SetRules';
import BuyerMap from './pages/BuyerMap';
import SearchFilters from './pages/SearchFilters';
import CarDetail from './pages/CarDetail';
import ContactOwner from './pages/ContactOwner';
import TermsAgreement from './pages/TermsAgreement';
import AgreementReached from './pages/AgreementReached';
import RentalMap from './pages/RentalMap';
import RentSearchFilters from './pages/RentSearchFilters';
import RentalDetail from './pages/RentalDetail';
import BookingReview from './pages/BookingReview';
import Payment from './pages/Payment';
import RequestSent from './pages/RequestSent';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/restore" element={<Restore />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/my-listings" element={<MyListings />} />
        <Route path="/add-listing" element={<AddListing />} />
        <Route path="/add-listing/details" element={<CarDetails />} />
        <Route path="/add-listing/photos" element={<UploadPhotos />} />
        <Route path="/add-listing/location" element={<LocationDetails />} />
        <Route path="/add-listing/review" element={<ReviewListing />} />
        <Route path="/add-listing/rates" element={<SetRates />} />
        <Route path="/add-listing/availability" element={<SetAvailability />} />
        <Route path="/add-listing/rules" element={<SetRules />} />
        <Route path="/add-listing/success" element={<ListingSuccess />} />
        <Route path="/explore" element={<BuyerMap />} />
        <Route path="/explore/filters" element={<SearchFilters />} />
        <Route path="/explore/car/:id" element={<CarDetail />} />
        <Route path="/explore/contact" element={<ContactOwner />} />
        <Route path="/messages/agreement" element={<TermsAgreement />} />
        <Route path="/messages/agreement-reached" element={<AgreementReached />} />
        <Route path="/rent-map" element={<RentalMap />} />
        <Route path="/rent-map/filters" element={<RentSearchFilters />} />
        <Route path="/rent-map/car/:id" element={<RentalDetail />} />
        <Route path="/rent-map/booking-review" element={<BookingReview />} />
        <Route path="/checkout/payment" element={<Payment />} />
        <Route path="/checkout/success" element={<RequestSent />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/dashboard" element={<MyBookings />} />
        <Route path="/journey-complete" element={<JourneyComplete />} />
        <Route path="/post-trip-feedback" element={<PostTripFeedback />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
