import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/home";
import Shop from "./pages/shop";
import Artists from "./pages/artists";
import ArtistProfile from "./pages/artistprofile";
import Register from "./pages/Register";
import Login from "./pages/login";
import About from "./pages/about";
import ForgotPassword from "./pages/forgotpassword";
import ProductDetails from "./pages/productdetails";
import Cart from "./pages/cart";
import Checkout from "./pages/checkout";
import MyOrders from "./pages/myorders";
import CustomerDashboard from "./pages/customerdashboard";
import CustomRequest from "./pages/customrequest";
import MyRequests from "./pages/myrequests";

import ArtistDashboard from "./pages/artistdashboard";
import ArtistProfileManagement from "./pages/artistprofilemanagement";
import ArtistProducts from "./pages/artistproducts";
import ArtistOrders from "./pages/artistorders";
import ArtistEarnings from "./pages/artistearnings";
import Reviews from "./pages/reviews";

import AdminDashboard from "./pages/admindashboard";
import AdminArtists from "./pages/adminartists";
import AdminProducts from "./pages/adminproducts";
import AdminOrders from "./pages/adminorders";
import AdminCustomers from "./pages/admincustomers";
import AdminReviews from "./pages/adminreviews";

import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />

          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/artists" element={<Artists />} />
              <Route path="/artists/:id" element={<ArtistProfile />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/about" element={<About />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />

              {/* Customer Protected Routes */}
              <Route element={<ProtectedRoute allowedRoles={["CUSTOMER"]} />}>
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route
                  path="/customer-dashboard"
                  element={<CustomerDashboard />}
                />
                <Route path="/custom-request" element={<CustomRequest />} />
                <Route path="/my-requests" element={<MyRequests />} />
                <Route path="/reviews" element={<Reviews />} />
              </Route>

              {/* Artist Protected Routes */}
              <Route element={<ProtectedRoute allowedRoles={["ARTIST"]} />}>
                <Route path="/artist-dashboard" element={<ArtistDashboard />} />
                <Route
                  path="/artist-profile-management"
                  element={<ArtistProfileManagement />}
                />
                <Route path="/artist-products" element={<ArtistProducts />} />
                <Route path="/artist-orders" element={<ArtistOrders />} />
                <Route path="/artist-earnings" element={<ArtistEarnings />} />
              </Route>

              {/* Admin Protected Routes */}
              <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/admin-artists" element={<AdminArtists />} />
                <Route path="/admin-products" element={<AdminProducts />} />
                <Route path="/admin-orders" element={<AdminOrders />} />
                <Route path="/admin-customers" element={<AdminCustomers />} />
                <Route path="/admin-reviews" element={<AdminReviews />} />
              </Route>
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
