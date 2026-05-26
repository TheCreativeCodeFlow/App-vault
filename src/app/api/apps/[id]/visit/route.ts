import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();

  await supabase.from("app_visits").insert({
    app_id: id,
    user_id: authData.user?.id ?? null,
  });

  return NextResponse.json({ ok: true });
}
