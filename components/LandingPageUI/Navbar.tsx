import { Plus, User } from "lucide-react";
import { SignOutButton } from "../Auth/SignOutButton";
import { requireSession } from "@/lib/auth-utils";
import Link from "next/link";

async function Navbar() {
  const { user } = await requireSession();

  return (
    <>
      <div className="flex justify-between p-5 items-center bg-secondary border-b-2 border-black">
        <div>
          {/* TODO: replace text with logo here later */}
          <Link href="/dashboard">Star.ly</Link>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 text-sm sm:text-base">
          <Link href="/practice" className="p-1 border border-black/35">
            <span className="flex items-center gap-1">
              <Plus size={22} />
              <p className="hidden sm:inline">Add course</p>
            </span>
          </Link>
          {/* name and log out buttons here */}
          <Link href="/account" className="p-1">
            <span className="flex items-center gap-1">
              <User size={22} />
              <p className="hidden sm:inline">{user.name}</p>
            </span>
          </Link>
          <SignOutButton />
        </div>
      </div>
    </>
  );
}

export default Navbar;
