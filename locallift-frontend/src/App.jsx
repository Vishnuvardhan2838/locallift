import "./App.css";
import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/Home/Home";
import OfflineBusinesses from "./pages/OfflineBusinesses/OfflineBusinesses";
import OnlineBusinesses from "./pages/OnlineBusinesses/OnlineBusinesses";
import ListBusiness from "./pages/ListBusiness/ListBusiness";
import BusinessDetails from "./pages/BusinessDetails/BusinessDetails";
import Search from "./pages/Search/Search";

// Authentication
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

// User
import Profile from "./pages/Profile/Profile";
import Saved from "./pages/Saved/Saved";
import Notification from "./pages/Notification/Notification";
import Settings from "./pages/Settings/Settings";

// Business Dashboard
import Dashboard from "./pages/Dashboard/Dashboard";
import AddBusiness from "./pages/AddBusiness/AddBusiness";
import EditBusiness from "./pages/EditBusiness/EditBusiness";
import Products from "./pages/Products/Products";

// 404
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Local Businesses */}
      <Route path="/local-businesses" element={<OfflineBusinesses />} />

      {/* Online Businesses */}
      <Route path="/online-businesses" element={<OnlineBusinesses />} />

      {/* List Your Business */}
      <Route path="/list-business" element={<ListBusiness />} />

      {/* Business Details */}
      <Route path="/business/:id" element={<BusinessDetails />} />

      {/* Search */}
      <Route path="/search" element={<Search />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* User */}
      <Route path="/profile" element={<Profile />} />
      <Route path="/saved" element={<Saved />} />
      <Route path="/notifications" element={<Notification />} />
      <Route path="/settings" element={<Settings />} />

      {/* Business Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/add-business" element={<AddBusiness />} />
      <Route path="/dashboard/edit-business/:id" element={<EditBusiness />} />
      <Route path="/dashboard/products" element={<Products />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;