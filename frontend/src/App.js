import "./App.css";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import SummaryApi from "./common";
import Context from "./context";
import { useDispatch, useSelector } from "react-redux";
import { setUserDetails } from "./store/userSlice";
import { setWallets } from "./store/walletSlice"; // ✅ import wallet action
import Sidebar from "./components/Sidebar";
import Logo from "./components/Logo";

function App() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state?.user?.user);
  const location = useLocation();

  const fetchWallets = async () => {
    if (!user?._id) return;

    try {
      const response = await fetch(SummaryApi.getWallets.url, {
        method: SummaryApi.getWallets.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userId: user._id }),
      });

      const data = await response.json();
      if (data.success) {
        dispatch(setWallets(data.wallets || [])); // ✅ store wallets in redux
      }
    } catch (error) {
      console.error("Failed to fetch wallets:", error);
    }
  };

  useEffect(() => {
    fetchWallets();
  }, [user]);

  const fetchUserDetails = async () => {
    const dataResponse = await fetch(SummaryApi.current_user.url, {
      method: SummaryApi.current_user.method,
      credentials: "include",
    });
    const dataApi = await dataResponse.json();

    if (dataApi.success) {
      dispatch(setUserDetails(dataApi.data));
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const isAdminPanel = location.pathname.startsWith("/admin-panel");

  return (
    <Context.Provider value={{ fetchUserDetails , fetchWallets}}>
      <ToastContainer />
      <div className="flex">
        {/* Sidebar only when logged in and not admin-panel route */}
        {user && !isAdminPanel && <Sidebar />}

        {/* Main content */}
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="min-h-[calc(100vh-120px)] p-4">
            <Outlet />
          </main>

          {/* Footer Rendering */}
          {!isAdminPanel &&
            (user ? (
              <Footer />
            ) : (
              <footer className="bg-slate-200">
                <div className="flex justify-center">
                  <Logo w={270} h={60} />
                </div>
              </footer>
            ))}
        </div>
      </div>
    </Context.Provider>
  );
}

export default App;
