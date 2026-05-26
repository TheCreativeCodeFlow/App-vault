import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { data: app } = await supabase.from("apps").select("apk_path").eq("id", id).single();
  if (!app?.apk_path) {
    return NextResponse.json({ message: "No APK configured" }, { status: 400 });
  }

  await supabase.from("app_downloads").insert({
    app_id: id,
    user_id: authData.user.id,
  });

  const { data, error } = await supabase.storage.from("apks").createSignedUrl(app.apk_path, 60);
  if (error || !data?.signedUrl) {
    return NextResponse.json({ message: "Failed generating signed URL" }, { status: 400 });
  }

  return NextResponse.json({ signedUrl: data.signedUrl });
}
