import Image from "next/image";
import logo from "../../../public/images/logo/new_logo_gcci.jpg";

export default function Logo({ className = "h-8 w-auto", priority = false }) {
  return (
    <Image
      src={logo}
      alt="GCCI – Global Corporate Council India"
      priority={priority}
      className={className}
    />
  );
}