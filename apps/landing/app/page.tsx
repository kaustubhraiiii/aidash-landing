import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Commands } from "@/components/sections/commands";
import { Dashboard } from "@/components/sections/dashboard";
import { Architecture } from "@/components/sections/architecture";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <Commands />
      <Dashboard />
      <Architecture />
    </>
  );
}
