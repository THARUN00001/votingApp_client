import './App.css';
import React, { useState, useEffect } from 'react'; // Added useEffect and useState here
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Home from './pages/home';
import RegisterPage from './pages/register';
import LoginPage from "./pages/login"
import DashboardPage from "./pages/dashboard"
import CreateNewPoll from "./pages/createNewPoll"
import ViewMyPolls from "./pages/viewMyPolls"
import DiscoverPolls from "./pages/discoverPolls"
import Voting from "./pages/voting"
import PollInsights from './pages/pollInsights';

// 1. Keep this helper component outside
const ProtectedRoute = ({ isAuthenticated, isLoading , user}) => {
  if (isLoading) return <div>Loading...</div>;
  return isAuthenticated ? <Outlet context={user} /> : <Navigate to="/login" replace />;
};

function App() {
  // 2. Move Hooks INSIDE the App function
    const [user, setUser] = useState(null); 
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Updated URL to match your backend /verifyToken route
        const res = await fetch('http://localhost:4000/verifyToken', { credentials: 'include' });
        if (res.ok) {
        
        const data = await res.json();
        setIsAuthenticated(true);
        setUser(data.user); 
     
        

        
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);
   console.log(user);
  return (
  
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* 3. Protected Routes - Wrapped in ProtectedRoute */}
          <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} isLoading={isLoading} user={user} />}>
            <Route path="/dashboard"  element={<DashboardPage  user={user}/>}/>
            <Route path="/createNewPoll" element={<CreateNewPoll user={user}/>} />
            <Route path='/ViewMyPolls' element={<ViewMyPolls user={user}/>} />
            <Route path='/discoverPolls' element={<DiscoverPolls user={user} />} />
            <Route path='/voting' element={<Voting user={user}/>} />
            <Route path='/pollInsights' element={<PollInsights user={user}/>} />
          </Route>
        </Routes>
      </BrowserRouter>

  );
}

export default App;
