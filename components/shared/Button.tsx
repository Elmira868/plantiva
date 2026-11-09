import { Button } from "../ui/button";
import type { ReactNode } from "react";

const MainButton = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
    return ( 
        <Button className={`bg-secondary hover:bg-primary text-white duration-300 transform transition-all ${className}`}>
            {children}
        </Button>
     );
}
 
export default MainButton;