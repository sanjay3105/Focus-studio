"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function TestSupabase() {
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    async function testConnection() {
      const supabase = createClient();

      const { error } = await supabase
        .from("bookings")
        .select("id")
        .limit(1);

      setStatus(
        error ? `Connection failed: ${error.message}` : "Supabase Connected Successfully!"
      );
    }

    testConnection();
  }, []);

  return <h2>{status}</h2>;
}
