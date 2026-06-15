import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET() {
  const { error } = await supabase.from("_test_connection").select("*").limit(1);

  // Any response from Supabase (even "table not found") means the connection works
  if (error && !error.message.includes("not find the table")) {
    return NextResponse.json({ status: "error", message: error.message }, { status: 500 });
  }

  return NextResponse.json({ status: "ok", message: "Supabase connection working" });
}
