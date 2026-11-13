
"use client";

import { useState } from "react";
import { useConvexAuth } from "convex/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User2, LogIn, UserPlus, Leaf, LogOut } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { authClient } from "@/lib/auth-client";

const UserAccount = () => {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message);
      }

      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="User account menu"
        className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-green-50 hover:text-green-700"
      >
        <User2 className="h-5 w-5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={12}
        className="w-64 overflow-hidden rounded-2xl border border-green-100 bg-white p-2 shadow-xl"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-3 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800">
                <Leaf size={21} />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-gray-900">
                  Welcome!
                </span>
                <span className="text-xs font-normal text-gray-500">
                  Your little green corner
                </span>
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-1 bg-green-100" />

        {isLoading ? (
          <div className="px-3 py-4 text-xs text-gray-500">
            Please wait...
          </div>
        ) : isAuthenticated ? (
          <DropdownMenuItem
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 focus:bg-red-50 focus:text-red-700"
          >
            <LogOut size={18} />
            {isSigningOut ? "Logging out..." : "Log out"}
          </DropdownMenuItem>
        ) : (
          <>
            <DropdownMenuItem
              render={<Link href="/pages/login" />}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 focus:bg-green-50 focus:text-green-800"
            >
              <LogIn size={18} className="text-primary" />
              Login
            </DropdownMenuItem>

            <DropdownMenuItem
              render={<Link href="/pages/sign-up" />}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 focus:bg-green-50 focus:text-green-800"
            >
              <UserPlus size={18} className="text-primary" />
              Sign Up
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserAccount;
