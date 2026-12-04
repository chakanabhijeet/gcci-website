import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { navigation } from "@/data/navigation";
import { images, contact } from "@/data/home";
import CopyrightYear from "./CopyrightYear";

const group = (label) => navigation.find((n) => n.label === label).children;

function Column({ title, items }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">{title}</h3>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i.href}><Link href={i.href} className="transition-colors hover:text-blue-600 dark:hover:text-blue-400">{i.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <span className="inline-block rounded-md bg-white p-1.5 ring-1 ring-black/10">
            <Image src={images.logo} alt="GCCI" width={130} height={44} className="h-9 w-auto" />
          </span>
          <p className="text-sm text-muted-foreground">
            Global Corporate Council India – GCCI / GCCI International LLP. Transforming organizations through knowledge, innovation and collaboration.
          </p>
        </div>
        <Column title="Company" items={group("About Us")} />
        <Column title="Services" items={group("Services")} />
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Contact</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {contact.email && <li className="flex gap-2"><Mail className="size-4 shrink-0" />{contact.email}</li>}
            {contact.phone && <li className="flex gap-2"><Phone className="size-4 shrink-0" />{contact.phone}</li>}
            {contact.address && <li className="flex gap-2"><MapPin className="size-4 shrink-0" />{contact.address}</li>}
            <li><Link href="/contact" className="font-medium text-blue-600 hover:underline dark:text-blue-400">Get a Free Quote →</Link></li>
          </ul>
        </div>
      </div>
      <Separator />
    <p className="px-4 py-5 text-center text-xs text-muted-foreground">
  © <CopyrightYear /> GCCI International LLP. All rights reserved.
</p>
    </footer>
  );
}