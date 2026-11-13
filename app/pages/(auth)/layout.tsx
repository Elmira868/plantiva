
import { ArrowLeft } from "lucide-react";
import Link from "next/link";


const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <div className="px-4 py-3">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-accent bg-white px-4 py-2 text-sm font-medium text-green-800 shadow-sm transition-all duration-300 hover:border-green-700 hover:bg-secondary hover:text-white hover:shadow-md active:scale-95"
        >
          <ArrowLeft
            size={18}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          <span className="font-inter">Back</span>
        </Link>
      </div>

      <div>{children}</div>
    </div>
  );
};

export default AuthLayout;
