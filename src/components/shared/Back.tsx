import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

export default function Back({
  children,
  className,
  cb,
}: {
  children: React.ReactNode;
  className?: string
  cb?: () => void
}) {
  const navigate = useNavigate();

  const click = () => {
    console.log("cb value : ", cb)
    cb ? cb() : navigate(-1)
  }
  return (
    <div className={cn("w-full", className)}>
      <div className="flex w-full py-2 sticky top-0 z-40 bg-background/70 backdrop-blur-md">
        <span
          className="border rounded-full p-1  w-fit"
          onClick={click}
        >
          <ArrowLeft />
        </span>
      </div>
      {children}
    </div>
  );
}
