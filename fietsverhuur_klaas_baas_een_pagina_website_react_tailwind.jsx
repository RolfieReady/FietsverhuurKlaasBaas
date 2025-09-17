import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bike, Calendar, MapPin, Shield, Wrench, CheckCircle, Info, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

// --- Config --- //
const COMPANY = {
  name: "Fietsverhuur Klaas Baas",
  city: "Utrecht",
  area: "Binnenstad",
  phone: "+31 6 1234 5678",
  email: "hallo@klaasbaasfietsen.nl",
  address: "Neude / Voorstraat, Utrecht",
};

const PRICES = {
  dag: 12, // € per fiets per dag
  week: 50, // € per fiets per week
  maand: 120, // € per fiets per 28 dagen
};

const DEPOSIT_EUR = 75; // borg per fiets

function formatEUR(amount: number) {
  return new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(amount);
}

function daysBetween(start: string, end: string) {
  if (!start || !end) return 0;
  const s = new Date(start);
  const e = new Date(end);
  const ms = e.getTime() - s.getTime();
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

function ceilDiv(a: number, b: number) {
  return Math.ceil(a / b);
}

export default function FietsverhuurKlaasBaasApp() {
  const [tarief, setTarief] = useState<"dag" | "week" | "maand">("dag");
  const [aantal, setAantal] = useState(2);
  const [start, setStart] = useState("");
  const [eind, setEind] = useState("");
  const [naam, setNaam] = useState("");
  const [email, setEmail] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [opmerkingen, setOpmerkingen] = useState("");
  const [akkoord, setAkkoord] = useState(false);
  const [snelleAfhaal, setSnelleAfhaal] = useState(true);

  const dagen = useMemo(() => daysBetween(start, eind), [start, eind]);

  const prijs = useMemo(() => {
    if (dagen <= 0 || aantal <= 0) return 0;
    if (tarief === "dag") {
      return aantal * PRICES.dag * dagen;
    }
    if (tarief === "week") {
      const weken = ceilDiv(dagen, 7);
      return aantal * PRICES.week * Math.max(1, weken);
    }
    const maanden = ceilDiv(dagen, 28);
    return aantal * PRICES.maand * Math.max(1, maanden);
  }, [tarief, dagen, aantal]);

  const borg = useMemo(() => Math.max(0, aantal * DEPOSIT_EUR), [aantal]);

  const isValid = useMemo(() => {
    return naam.trim() && email.includes("@") && start && eind && aantal > 0 && akkoord && dagen > 0;
  }, [naam, email, start, eind, aantal, akkoord, dagen]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    const ref = `KB-${Date.now().toString().slice(-6)}`;
    const payload = {
      ref,
      tarief,
      aantal,
      start,
      eind,
      naam,
      email,
      telefoon,
      opmerkingen,
      snelleAfhaal,
      prijsEUR: prijs,
      borgEUR: borg,
    };
    // In een echte app: POST naar jouw backend of naar een tool als Formspree/Make/Zapier.
    console.table(payload);
    alert(
      `Bedankt ${naam}!\n\nVoorlopige reservering aangemaakt (referentie ${ref}).\nTotaal huur: ${formatEUR(prijs)} + borg: ${formatEUR(borg)} (contant of Tikkie bij afhalen).\n\nWe mailen je z.s.m. op ${email}.`
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50" />
        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <Bike className="h-7 w-7" />
            <span className="text-lg font-bold">{COMPANY.name}</span>
            <Badge variant="outline" className="ml-2">{COMPANY.city}</Badge>
          </div>
          <div className="hidden gap-6 md:flex">
            <a href="#prijzen" className="hover:underline">Prijzen</a>
            <a href="#boeken" className="hover:underline">Boeken</a>
            <a href="#hoe-het-werkt" className="hover:underline">Hoe het werkt</a>
            <a href="#faq" className="hover:underline">FAQ</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5" /> <a className="hover:underline" href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a>
          </div>
        </nav>
        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Echte Hollandse stadsfietsen, 
              <span className="block text-blue-700">verhuur in hartje Utrecht</span>
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              We knappen zelf degelijke stadsfietsen op. Huur per dag, week of maand. Ophalen nabij {COMPANY.area}, {COMPANY.city}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge className="text-base"><Wrench className="mr-1 inline h-4 w-4"/> Zelf opgeknapt</Badge>
              <Badge variant="outline"><Shield className="mr-1 inline h-4 w-4"/> 2 sloten & verlichting</Badge>
              <Badge variant="outline"><MapPin className="mr-1 inline h-4 w-4"/> {COMPANY.address}</Badge>
            </div>
            <div className="mt-8 flex gap-3">
              <a href="#boeken"><Button size="lg">Reserveer direct</Button></a>
              <a href="#hoe-het-werkt"><Button variant="outline" size="lg">Hoe het werkt</Button></a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5"/> Snel een prijsindicatie</CardTitle>
                <CardDescription>Vul je data in en zie meteen de prijs.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label>Startdatum</Label>
                    <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
                  </div>
                  <div>
                    <Label>Einddatum</Label>
                    <Input type="date" value={eind} onChange={(e) => setEind(e.target.value)} />
                  </div>
                  <div>
                    <Label>Aantal fietsen</Label>
                    <Input type="number" min={1} value={aantal} onChange={(e) => setAantal(parseInt(e.target.value || "1"))} />
                  </div>
                  <div>
                    <Label>Tarief</Label>
                    <Tabs value={tarief} onValueChange={(v) => setTarief(v as any)} className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="dag">Dag</TabsTrigger>
                        <TabsTrigger value="week">Week</TabsTrigger>
                        <TabsTrigger value="maand">Maand</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border p-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span>{dagen} dag(en) • {aantal} fiets(en) • tarief: {tarief}</span>
                    <strong className="text-lg">{formatEUR(prijs)}</strong>
                  </div>
                  <p className="mt-1 text-gray-600">Borg: {formatEUR(borg)} (terug bij onbeschadigde inlevering).</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </header>

      {/* Prijzen */}
      <section id="prijzen" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Transparante prijzen</h2>
        <p className="mt-2 text-gray-700">Alle prijzen per fiets. Kettingslot & ringslot inbegrepen. Kinderzitje of krat op aanvraag.</p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {["dag","week","maand"].map((key) => (
            <Card key={key} className="relative">
              <CardHeader>
                <CardTitle className="capitalize">{key}</CardTitle>
                <CardDescription>{key === "dag" ? "Flexibel en snel" : key === "week" ? "Ideaal voor stadsbezoek" : "Voordelig voor langer gebruik"}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 text-3xl font-extrabold">{formatEUR(PRICES[key as keyof typeof PRICES])}</div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4"/> Echte Hollandse stadsfiets (opa/omafiets)</li>
                  <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4"/> Verlichting, bel, 2 sloten</li>
                  <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4"/> Basis pechhulp binnen {COMPANY.city}</li>
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Boeken */}
      <section id="boeken" className="bg-gray-50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6 flex items-center gap-2">
            <Calendar className="h-5 w-5"/>
            <h2 className="text-2xl font-bold">Reserveren</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Gegevens</CardTitle>
                <CardDescription>We bevestigen altijd nog even per mail of WhatsApp.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label>Naam</Label>
                    <Input value={naam} onChange={(e) => setNaam(e.target.value)} placeholder="Voor- en achternaam" />
                  </div>
                  <div>
                    <Label>E-mail</Label>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jij@example.com" />
                  </div>
                  <div>
                    <Label>Telefoon (handig voor afstemming)</Label>
                    <Input value={telefoon} onChange={(e) => setTelefoon(e.target.value)} placeholder="06…" />
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div className="w-full">
                      <Label>Snelle afhaal (we zetten de fietsen klaar)</Label>
                      <div className="mt-2 flex items-center gap-2 rounded-lg border p-3 text-sm">
                        <Switch checked={snelleAfhaal} onCheckedChange={setSnelleAfhaal} />
                        <span>Ja, graag klaarzetten op afspraak</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label>Startdatum</Label>
                    <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
                  </div>
                  <div>
                    <Label>Einddatum</Label>
                    <Input type="date" value={eind} onChange={(e) => setEind(e.target.value)} />
                  </div>
                  <div>
                    <Label>Aantal fietsen</Label>
                    <Input type="number" min={1} value={aantal} onChange={(e) => setAantal(parseInt(e.target.value || "1"))} />
                  </div>
                  <div>
                    <Label>Tarief</Label>
                    <Tabs value={tarief} onValueChange={(v) => setTarief(v as any)} className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="dag">Dag</TabsTrigger>
                        <TabsTrigger value="week">Week</TabsTrigger>
                        <TabsTrigger value="maand">Maand</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                  <div className="md:col-span-2">
                    <Label>Opmerkingen</Label>
                    <Textarea rows={4} value={opmerkingen} onChange={(e) => setOpmerkingen(e.target.value)} placeholder="Bijv. framemaat ~57cm, kinderzitje, krat, voorkeur tijdstip" />
                  </div>
                  <div className="md:col-span-2">
                    <div className="rounded-xl border p-4 text-sm">
                      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-2">
                          <Info className="h-4 w-4"/>
                          <span>{dagen} dag(en) • {aantal} fiets(en) • tarief: {tarief}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-xs uppercase tracking-wide text-gray-500">Totaal huur</div>
                          <div className="text-2xl font-extrabold">{formatEUR(prijs)}</div>
                          <div className="text-xs text-gray-600">Borg bij afhalen: {formatEUR(borg)}</div>
                        </div>
                      </div>
                      <label className="mt-4 flex items-center gap-2 text-gray-700">
                        <input type="checkbox" checked={akkoord} onChange={(e) => setAkkoord(e.target.checked)} />
                        <span>Ik ga akkoord met de <a className="underline" href="#voorwaarden">huurvoorwaarden</a>.</span>
                      </label>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <Button type="submit" size="lg" disabled={!isValid} className="w-full md:w-auto">Voorlopig reserveren</Button>
                    {!isValid && (
                      <p className="mt-2 text-sm text-gray-600">Vul alle velden in en accepteer de voorwaarden.</p>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Openingstijden & locatie</CardTitle>
                <CardDescription>Afhalen in overleg; vaak dezelfde dag mogelijk.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-700">
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/> {COMPANY.address}</div>
                <div className="flex items-center gap-2"><Clock className="h-4 w-4"/> Ma–Za 09:00–18:00, Zo op aanvraag</div>
                <div className="flex items-center gap-2"><Phone className="h-4 w-4"/> <a className="underline" href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a></div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4"/> <a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
                <div className="overflow-hidden rounded-xl">
                  <iframe
                    title="Kaart Utrecht centrum"
                    src="https://www.google.com/maps?q=Domplein%2C%20Utrecht&output=embed"
                    className="h-56 w-full border-0"
                    loading="lazy"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Hoe het werkt */}
      <section id="hoe-het-werkt" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Hoe het werkt</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "1. Boek online",
              text: "Kies je data, aantal en laat je contact achter. Je krijgt direct een prijs en referentie.",
            },
            {
              title: "2. Bevestiging & afhaal",
              text: "We stemmen per app/mail af. Ophalen bij {area}. Neem legitimatie mee en borg per fiets.",
            },
            {
              title: "3. Fietsen & inleveren",
              text: "Veel plezier! Lever in op het afgesproken tijdstip/plek; borg retour bij oké-check.",
            },
          ].map((s, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>{s.title.replace("{area}", COMPANY.area)}</CardTitle>
                <CardDescription>{s.text.replace("{area}", COMPANY.area)}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-gray-50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold">Veelgestelde vragen</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Wat voor fietsen zijn het?</CardTitle>
              </CardHeader>
              <CardContent>
                Stevige, opgeknapte Hollandse stadsfietsen (opa/omafietsen) met terugtraprem, 3 versnellingen waar mogelijk, en verlichting.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Welke framematen hebben jullie?</CardTitle>
              </CardHeader>
              <CardContent>
                Meestal 53–61 cm. Zet je voorkeur in de opmerkingen; we regelen iets passends.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Hoe werkt de borg?</CardTitle>
              </CardHeader>
              <CardContent>
                {formatEUR(DEPOSIT_EUR)} per fiets. Contant of via Tikkie bij afhalen. Bij schade of verlies verrekenen we dit eerlijk in overleg.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Wat bij pech?</CardTitle>
              </CardHeader>
              <CardContent>
                Binnen {COMPANY.city} proberen we je dezelfde dag te helpen of om te ruilen. Bel of app ons even.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Voorwaarden */}
      <section id="voorwaarden" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Korte huurvoorwaarden</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-gray-700">
          <li>Geldige legitimatie tonen bij afhalen (kopie niet nodig).</li>
          <li>Borg {formatEUR(DEPOSIT_EUR)} per fiets; wordt teruggegeven bij schadevrij inleveren.</li>
          <li>Bij diefstal altijd aangifte doen; eigen risico max. waarde fiets minus borg.</li>
          <li>Je bent verantwoordelijk als huurder voor correcte afsluiting (2 sloten).</li>
          <li>Rijden binnen Nederland; geen wedstrijden of stunts 😉.</li>
          <li>Kleine gebruiksschade (bandenspanning, lampje) rekenen we niet moeilijk over.</li>
        </ul>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold"><Bike className="h-5 w-5"/>{COMPANY.name}</div>
            <p className="mt-2 text-sm text-gray-600">{COMPANY.area}, {COMPANY.city} • {COMPANY.address}</p>
          </div>
          <div className="space-y-1 text-sm">
            <div><Phone className="mr-1 inline h-4 w-4"/> <a className="underline" href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a></div>
            <div><Mail className="mr-1 inline h-4 w-4"/> <a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-6xl px-4 text-xs text-gray-500">© {new Date().getFullYear()} {COMPANY.name}. Alle rechten voorbehouden.</div>
      </footer>
    </div>
  );
}
