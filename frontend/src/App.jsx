import { Route, Routes, Navigate } from "react-router";
import ChatPage from "./pages/ChatPage";
import LogInPage from "./pages/LogInPage";
import SignUpPage from "./pages/SignUpPage";
import { useAuthStore } from "./store/useAuthStore";
import {useEffect} from "react";
import PageLoader from "./components/pageLoader";
import { Toaster } from "react-hot-toast";



function App() {
  const { checkAuth, isCheckingAuth, authUser } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  console.log({authUser});

  if (isCheckingAuth) return <PageLoader />;


  return (
    <div className="min-h-screen bg-[#030404] relative flex items-center justify-center p-4 overflow-hidden">

      {/* BASE BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_10%,rgba(100,69,28,0.18),transparent_35%),radial-gradient(ellipse_at_95%_90%,rgba(0,100,87,0.20),transparent_35%)] pointer-events-none" />

      {/* SUBTLE BACKGROUND GRID */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(198,164,106,0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(198,164,106,0.045) 1px, transparent 1px)
          `,
          backgroundSize: "100px 90px",
        }}
      />

      {/* MIDNIGHT FLOW RIBBONS */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="goldRibbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8C6A36" stopOpacity="0.05" />
            <stop offset="35%" stopColor="#C6A46A" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#F1D49A" stopOpacity="0.95" />
            <stop offset="75%" stopColor="#A77B3E" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8C6A36" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="tealRibbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0D6258" stopOpacity="0.02" />
            <stop offset="45%" stopColor="#16796D" stopOpacity="0.35" />
            <stop offset="65%" stopColor="#35B5A1" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0D6258" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="fineGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C6A46A" stopOpacity="0" />
            <stop offset="45%" stopColor="#C6A46A" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#C6A46A" stopOpacity="0" />
          </linearGradient>

          <filter id="ribbonGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* TOP-LEFT GOLD RIBBON GLOW */}
        <path
          d="M-100 300 C100 140 180 290 340 90 S430 -30 500 -100"
          stroke="#C6A46A"
          strokeWidth="24"
          strokeOpacity="0.22"
          filter="url(#ribbonGlow)"
        />

        {/* TOP-LEFT GOLD RIBBONS */}
        <path
          d="M-100 320 C90 145 185 285 340 90 S440 -30 500 -100"
          stroke="url(#goldRibbon)"
          strokeWidth="2.2"
        />
        <path
          d="M-100 340 C100 165 200 305 355 110 S455 -10 515 -80"
          stroke="url(#fineGold)"
          strokeWidth="1"
        />
        <path
          d="M-100 365 C110 190 215 325 370 130 S470 10 530 -60"
          stroke="url(#fineGold)"
          strokeWidth="0.8"
        />
        <path
          d="M-100 285 C80 125 175 260 320 70 S420 -50 480 -120"
          stroke="url(#tealRibbon)"
          strokeWidth="1.5"
        />

        {/* TOP-RIGHT GOLD FLOW */}
        <path
          d="M850 -100 C940 10 1050 110 1170 90 S1350 25 1540 -35"
          stroke="url(#goldRibbon)"
          strokeWidth="1.4"
        />
        <path
          d="M800 -70 C920 45 1040 140 1175 120 S1370 55 1540 0"
          stroke="url(#fineGold)"
          strokeWidth="0.8"
        />
        <path
          d="M900 -100 C1010 15 1090 155 1230 145 S1400 90 1540 60"
          stroke="url(#fineGold)"
          strokeWidth="0.7"
        />

        {/* LOWER FLOWING RIBBON */}
        <path
          d="M-100 980 C120 760 230 1000 400 835 S610 650 760 690 S980 805 1130 680 S1330 410 1540 340"
          stroke="#C6A46A"
          strokeWidth="20"
          strokeOpacity="0.15"
          filter="url(#ribbonGlow)"
        />
        <path
          d="M-100 980 C120 760 230 1000 400 835 S610 650 760 690 S980 805 1130 680 S1330 410 1540 340"
          stroke="url(#goldRibbon)"
          strokeWidth="1.8"
        />
        <path
          d="M-100 950 C130 730 240 970 410 805 S620 620 770 660 S990 775 1140 650 S1340 380 1540 310"
          stroke="url(#fineGold)"
          strokeWidth="0.8"
        />
        <path
          d="M-100 1010 C110 800 220 1030 390 865 S600 680 750 720 S970 835 1120 710 S1320 440 1540 370"
          stroke="url(#fineGold)"
          strokeWidth="0.8"
        />

        {/* TEAL RIBBON THROUGH LOWER EDGE */}
        <path
          d="M-100 650 C80 510 180 450 300 300 S430 100 540 -30"
          stroke="url(#tealRibbon)"
          strokeWidth="30"
          strokeOpacity="0.4"
          filter="url(#ribbonGlow)"
        />
        <path
          d="M-100 650 C80 510 180 450 300 300 S430 100 540 -30"
          stroke="url(#tealRibbon)"
          strokeWidth="1.5"
        />
        <path
          d="M-100 690 C80 550 180 490 300 340 S430 140 540 10"
          stroke="url(#tealRibbon)"
          strokeWidth="0.8"
        />

        {/* RIGHT EDGE TEAL AND GOLD RIBBONS */}
        <path
          d="M1540 180 C1390 250 1400 390 1320 500 S1190 640 1100 710"
          stroke="#0D6258"
          strokeWidth="26"
          strokeOpacity="0.2"
          filter="url(#ribbonGlow)"
        />
        <path
          d="M1540 180 C1390 250 1400 390 1320 500 S1190 640 1100 710"
          stroke="url(#tealRibbon)"
          strokeWidth="1.4"
        />
        <path
          d="M1540 230 C1400 290 1420 420 1340 530 S1210 670 1120 740"
          stroke="url(#goldRibbon)"
          strokeWidth="1.2"
        />
        <path
          d="M1540 270 C1430 330 1440 450 1360 560 S1230 700 1140 770"
          stroke="url(#fineGold)"
          strokeWidth="0.7"
        />
      </svg>

      {/* SMALL AMBIENT LIGHTS */}
      <div className="absolute top-[12%] left-[4%] size-1 rounded-full bg-[#C6A46A]/60 shadow-[0_0_12px_2px_rgba(198,164,106,0.25)] pointer-events-none" />
      <div className="absolute top-[43%] right-[17%] size-1 rounded-full bg-[#C6A46A]/40 shadow-[0_0_10px_2px_rgba(198,164,106,0.2)] pointer-events-none" />
      <div className="absolute bottom-[14%] left-[17%] size-1 rounded-full bg-[#1D9C8A]/60 shadow-[0_0_12px_2px_rgba(29,156,138,0.3)] pointer-events-none" />

      {/* APP ROUTES */}
      <div className="relative z-10 w-full min-h-[calc(100vh-2rem)]">
        <Routes>
          <Route path="/" element={authUser ? <ChatPage /> : <Navigate to={"/login"} />} />
          <Route path="/login" element={!authUser ? <LogInPage /> : <Navigate to={"/"} />} />
          <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to={"/"} />} />
        </Routes>
        <Toaster/>
      </div>

    </div>
  );
}

export default App;
