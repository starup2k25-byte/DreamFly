import { useState, useEffect } from "react";
import { getSupabaseClient } from "./utils/supabase/client";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { MainPage } from "./components/MainPage";
import { Dashboard } from "./components/Dashboard";

export interface UserProfile {
  name: string;
  grade: string;
  gender: string;
  dreamJob: string;
  subjects: Array<{ name: string; marks: number }>;
  skills: string[];
  customSkills: string[];
}

export default function App() {
  const [authState, setAuthState] = useState<'login' | 'signup' | 'authenticated'>('login');
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const supabase = getSupabaseClient();

        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (session && !error) {
          console.log("Existing session found");
          setAccessToken(session.access_token);
          setUserId(session.user.id);
          setAuthState('authenticated');
        } else {
          console.log("No existing session");
        }
      } catch (err) {
        console.error(`Error checking session: ${err}`);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const handleLoginSuccess = (token: string, uid: string) => {
    console.log("Login successful, setting auth state");
    setAccessToken(token);
    setUserId(uid);
    setAuthState('authenticated');
  };

  const handleSignupSuccess = () => {
    console.log("Signup successful, switching to login");
    setAuthState('login');
  };

  const handleProfileComplete = (profile: UserProfile) => {
    setUserProfile(profile);
  };

  const handleReset = () => {
    setUserProfile(null);
  };

  const handleLogout = async () => {
    try {
      const supabase = getSupabaseClient();
      
      await supabase.auth.signOut();
      console.log("User logged out successfully");
      
      setAccessToken(null);
      setUserId(null);
      setUserProfile(null);
      setAuthState('login');
    } catch (err) {
      console.error(`Error during logout: ${err}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #001f3f 0%, #003366 100%)' }}>
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (authState === 'login') {
    return (
      <Login 
        onLoginSuccess={handleLoginSuccess}
        onSwitchToSignup={() => setAuthState('signup')}
      />
    );
  }

  if (authState === 'signup') {
    return (
      <Signup 
        onSignupSuccess={handleSignupSuccess}
        onSwitchToLogin={() => setAuthState('login')}
      />
    );
  }

  return (
    <div className="size-full" style={{ background: 'linear-gradient(135deg, #001f3f 0%, #003366 100%)' }}>
      {!userProfile ? (
        <MainPage onProfileComplete={handleProfileComplete} />
      ) : (
        <Dashboard userProfile={userProfile} onReset={handleReset} onLogout={handleLogout} />
      )}
    </div>
  );
}
