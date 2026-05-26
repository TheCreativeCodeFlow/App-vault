"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type UserMenuProps = {
  email: string;
};

export function UserMenu({ email }: UserMenuProps) {
  const router = useRouter();

  return (
    <div className="flex items-center gap-3">
      <p className="hidden text-sm text-slate-300 md:block">{email}</p>
      <button
        className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
        onClick={async () => {
          const supabase = createClient();
          await supabase.auth.signOut();
          document.cookie = "vault_login_at=; Max-Age=0; path=/";
          router.refresh();
        }}
      >
        Logout
      </button>
    </div>
  );
}
