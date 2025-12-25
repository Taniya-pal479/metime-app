import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/auth/Login';
import Register  from './Pages/auth/Register';
import EnterCode from "./Pages/auth/EnterCode";
import BookLogin from "./Pages/auth/BookLogin";
import BookRegister from "./Pages/auth/BookRegister"

// Onboarding Pages
import Welcome from './Pages/OnboardingPage/Welcome';
import Service from './Pages/OnboardingPage/Service';
import Needs from './Pages/OnboardingPage/Needs'; 
import Professional from './Pages/OnboardingPage/Professional';
import MainHome from './Pages/MainHome';
import SalonDetail from './Pages/SalonDetail';

// Main & Booking Pages
import BookSlot from "./Pages/Booking/BookSlot" 
import BookingSlot2 from './Pages/Booking/BookingSlot2';
 import Thankyou from './Pages/Booking/Thankyou';
import YourBookings from './Pages/Booking/YourBooking';
import Checkout from './Pages/CheckoutPages/Checkout';
import AddCard from './Pages/CheckoutPages/AddCard';
import Verify from "./Pages/auth/Verify"



function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          {/* Onboarding Flow */}
          <Route path="/" element={<Welcome />} />
          <Route path="/onboarding/service" element={<Service />} />
          <Route path="/onboarding/needs" element={<Needs/>} />
          <Route path="/onboarding/professional" element={<Professional/>}/>


          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Register />} />
          <Route path="/verify" element={<EnterCode />} />
          <Route path='/login1' element={<BookLogin/>}/>
          <Route path='/signup1' element={<BookRegister/>}/>
          <Route path='/verify1' element={<Verify/>}/>

          <Route path='/home' element={<MainHome/>}/>
          <Route path="/details" element={<SalonDetail/>}/>
         

          {/* Main App Routes */}
           
          
          {/* Booking Flow */}
          <Route path="/book" element={<BookSlot/>}/>
          <Route path="/thanku" element={<Thankyou/>}/>
           <Route path="/status" element={<YourBookings/>}/>
           <Route path="/prefrence" element={<BookingSlot2/>}/>
          
          
          {/* Profile/Bookings */}

          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/addcard" element={<AddCard/>}/>
          

          {/* Fallback route - redirects unknown paths to Welcome */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;