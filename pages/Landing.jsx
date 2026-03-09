import React from "react";
import { AdjustmentsHorizontalIcon, CalendarIcon, CheckIcon, MagnifyingGlassIcon, MapIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Image } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="relative overflow-hidden rounded-2xl bg-[var(--color-background)]">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/20 via-[var(--color-secondary)]/10 to-[var(--color-accent)]/20" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center px-6 md:px-10 py-12">
      <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2">
      <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">New</Chip>
      <span className="text-[var(--color-text)] text-sm">AI-powered planning</span>
      </div>
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold leading-tight">Plan a breathtaking wedding with AI—find, book, and manage vendors in one place.</h1>
      <p className="text-[var(--color-text)]/90 text-base md:text-lg max-w-xl">WeddAI connects you with pre‑vetted venues, photographers, caterers, and planners—plus smart tools to manage budget, guests, and tasks.</p>
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
      <Link to="/dashboard">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-6">Start planning</Button>
      </Link>
      <Link to="/marketplace">
      <Button variant="flat" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] px-6">Explore vendors</Button>
      </Link>
      </div>
      <div className="flex items-center gap-2 pt-3">
      <StarIcon className="w-5 h-5 text-[var(--color-accent)]" />
      <span className="text-[var(--color-text)] text-sm">Loved by 10,000+ couples</span>
      </div>
      </div>
      <div className="hidden lg:grid grid-cols-3 gap-3">
      {["https://pixabay.com/get/gfee17ef1b87da74514cecc21a8a3ca52df37af61320778f00f764069a9a96732b5e2431e96bcb8c5021f9b34969cb4dcf378a859837b2d314a984d89d56fc6e6_640.jpg","https://pixabay.com/get/g1234fdf7caecfb29a5fb0872d95c454871b225b2a9354b1fda8790d3c6078288b6ce7f16e8a8cb134ae862b901e9dca0f6dc0e37ed1fa8d142d82b4e5b6a14f3_640.jpg","https://pixabay.com/get/g1047ccabcfb2d5dfd92a11eda83b46d518d9db2fa90df99606f223c5c7bdf4778a37217aaf89574b25dfa0e1523234e9ec65e387174fd4031103a54930d8c65d_640.jpg","https://pixabay.com/get/gc74483a9104507aab25d8fd2daf62e0f3c38fe16ebbc5fc08c654cd65846c90a63056834fc66493f3fa4b38a0b223e63eb0919930da29f3df2984cbd8463c88e_640.jpg","https://pixabay.com/get/gb1c4d4d4636d332ccb44f262f24124ddf48669da20ce3e8a309c9d124ab7f41ab1108622f6a5b8f39636618befb1bef1a09f299742dd2fda87e89d51069a08ba_640.jpg","https://pixabay.com/get/gcd986ddc70efb0bd99fe2ba5f42cb3379552f56bb6771dea46ff4f0acd1b43e11b811d50a512a69a32b10f967d2bd8e08ef88c6fa2608851d9334b5921b164af_640.jpg","https://pixabay.com/get/g36866f45a2f4ad96f85177fdd2738ea179be17b46bdc5e8d02a768c860e97b899f2fd1b30f1f6ebe386542b121a231f3_640.jpg","https://pixabay.com/get/g54723b97ab723e592159226e5f95a1f082bb5fba6ea5fc8bb1a980330759c373504aee2012e1094068628d750bcada34c00809d9df0b9232c72fca5d2de864c5_640.jpg","https://pixabay.com/get/g40405f69b4bc7bd9ada01f52c27c7becd5caa81e26df933a90fc2c30702395945c157ac246655894b78b31fffbbd49eabd0802f51d596f7fa30419ccb2dfcd4e_640.jpg"].map((src, i) => (
      <Image key={i} removeWrapper src={src} alt={`Wedding ${i+1}`} className={`w-full h-40 object-cover rounded-xl ${i % 2 === 0 ? 'mt-6' : ''}`} />
      ))}
      </div>
      </div>
      </section>

  <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[{
      icon: <AdjustmentsHorizontalIcon className="w-7 h-7 text-[var(--color-accent)]" />, 
      title: "Smart planning",
      desc: "AI suggests timelines and tasks tailored to your date, style, and budget.",
      chip: "AI-powered"
      },{
      icon: <MapIcon className="w-7 h-7 text-[var(--color-accent)]" />, 
      title: "Curated marketplace",
      desc: "Discover pre‑vetted venues, photographers, caterers, and planners.",
      chip: "Verified"
      },{
      icon: <CalendarIcon className="w-7 h-7 text-[var(--color-accent)]" />, 
      title: "Budget & guest tools",
      desc: "Track spending, manage RSVPs, and keep everyone on schedule.",
      chip: "Built‑in"
      }].map((f, idx) => (
      <Card key={idx} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-3">
      <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center">{f.icon}</div>
      <h3 className="text-[var(--color-text)] font-semibold text-lg">{f.title}</h3>
      <p className="text-[var(--color-text)] text-sm opacity-90">{f.desc}</p>
      <div className="flex items-center justify-between pt-1">
      <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{f.chip}</Chip>
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Learn more</Button>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>

  <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[{
      step: 1, icon: <MagnifyingGlassIcon className="w-6 h-6 text-[var(--color-primary)]" />, title: "Tell us your vision", desc: "Set your date, style, guest count, and priorities in minutes."
      },{
      step: 2, icon: <CheckIcon className="w-6 h-6 text-[var(--color-primary)]" />, title: "Get curated matches", desc: "Browse AI‑picked vendors and shortlist your favorites."
      },{
      step: 3, icon: <CalendarIcon className="w-6 h-6 text-[var(--color-primary)]" />, title: "Book & manage", desc: "Schedule appointments, track tasks, and manage your budget."
      }].map((s, idx) => (
      <Card key={idx} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-3">
      <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center">{s.icon}</div>
      <span className="text-[var(--color-text)] text-sm opacity-80">Step {s.step}</span>
      </div>
      <h3 className="text-[var(--color-text)] font-semibold text-lg">{s.title}</h3>
      <p className="text-[var(--color-text)] text-sm opacity-90">{s.desc}</p>
      {idx === 0 && (<Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Start now</Button>)}
      </CardBody>
      </Card>
      ))}
      </div>
      </section>

  <section className="w-full">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  {[
  { name: "Alex & Jamie", quote: "WeddAI made everything simple—from finding our venue to tracking RSVPs.", src: "https://pixabay.com/get/g848ff1f10dc6190b9a34b07b2c839a76e9567eca57d12a1cc08ef0d075b9bafb36fa0d933f08b7b7d61e26fea855bfaac90dac791ddb435fc2a7abd3c34d5fa0_640.jpg" },
  { name: "Priya & Sam", quote: "The AI suggestions were spot on. We booked our dream photographer in a day!", src: "https://pixabay.com/get/gd6d7695e92bb994566b558cf9d278fbb27084321d769701cc30c62bd960e16540036c54c7fa52205b907d88484f5f90db43d42142e53c851419d36b2ed59da74_640.jpg" },
  { name: "Lina & Marco", quote: "Budgets, guests, tasks—all in one beautiful place.", src: "https://pixabay.com/get/g64e84b13af4e98f82e02d80fa75727ca7620a4f72e0a8bdf2d04bcd8815a24a1133f6f3f674664df950ee04c1dd1d0f4_640.jpg" },
  ].map((t, idx) => (
  <Card key={idx} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardBody className="p-5 space-y-3">
  <div className="flex items-center gap-3">
  <Avatar src={t.src} className="w-10 h-10" />
  <span className="text-[var(--color-text)] font-medium text-sm">{t.name}</span>
  </div>
  <p className="text-[var(--color-text)] text-sm">“{t.quote}”</p>
  </CardBody>
  </Card>
  ))}
  </div>
  </section>
      );

  <section className="w-full">
  <Card className="rounded-2xl overflow-hidden border border-[var(--color-border)]">
  <CardBody className="p-6 bg-gradient-to-r from-[var(--color-primary)]/25 to-[var(--color-accent)]/25">
  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
  <div>
  <h3 className="text-[var(--color-text)] text-xl font-semibold">Your dream day, planned to perfection</h3>
  <p className="text-[var(--color-text)] text-sm opacity-90">Kick off with smart checklists, budget tracking, and curated vendors.</p>
  </div>
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-6">Create your free plan</Button>
  </div>
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
