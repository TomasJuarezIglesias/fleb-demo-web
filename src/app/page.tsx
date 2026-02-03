import { div } from "framer-motion/client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex  flex-col justify-center">
      <h1>Pagina de inicio - FLEB</h1>
    <Link className="text-xl" href="Competidores">
    <span>Ir a sidebar</span></Link>
    <Link className="text-xl" href="Login">
    <span>Ir a login</span></Link>
    </div>
  );
}
