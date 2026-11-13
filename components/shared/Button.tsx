import { Button } from "../ui/button";
import type { ComponentProps } from "react";

type MainButtonProps = Omit<ComponentProps<typeof Button>, "className"> & {
  className?: string;
};

const MainButton = ({
  children,
  className = "",
  ...props
}: MainButtonProps) => {
  return (
    <Button
      {...props}
      className={`bg-secondary hover:bg-primary text-white duration-300 transform transition-all ${className}`}
    >
      {children}
    </Button>
  );
};

export default MainButton;