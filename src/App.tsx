import { createClient, SupabaseClient, type User } from "@supabase/supabase-js";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Checkin from "./Checkin";
import React from "react";

const supabase: SupabaseClient = createClient(
  "https://rfgnubwzhqzpkttafojn.supabase.co",
  "sb_publishable_gLq9mShgW_mQu6NDFGdN1g_K_i8sBxt"
);

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route
          index
          element={
            <ProtectedRoute>
              <Checkin supabase={supabase} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

type AuthState = "uninitialized" | "signed_out" | User;

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AuthState>("uninitialized");

  React.useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setState(user ?? "signed_out");
      if (!user) {
        signIn(import.meta.env.BASE_URL);
      }
    });
  }, []);

  switch (state) {
    case "uninitialized":
      return <h1>Wins and Loses</h1>;
    case "signed_out":
      return (
        <button onClick={() => signIn(import.meta.env.BASE_URL)}>
          Sign in
        </button>
      );
    default:
      return <>{children}</>;
  }
}

function signIn(redir: string): void {
  supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: redir },
  });
}

export default App;
