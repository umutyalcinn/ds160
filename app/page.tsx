import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { SignedIn, UserButton } from "@clerk/nextjs"

export default function Home() {

  return (
    <main className="flex flex-col">
      <SignedIn>
        <header className="flex justify-end py-4 px-8">
          <UserButton />
        </header>
      </SignedIn>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-blue-50 to-white px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Apply for Your Visa Online, Fast & Hassle-Free
        </h1>
        <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
          Trusted by thousands of travelers. Get your visa approved without stress.
        </p>
        <div className="flex gap-4">
          <a href="/auth/login">
            <Button size="lg">Hemen Başlayın</Button>
          </a>
          <Button variant="outline" size="lg">Check Requirements</Button>
        </div>
        <div className="flex gap-6 mt-10 text-sm text-muted-foreground">
          <span>✅ Secure</span>
          <span>⭐ 4.9/5 Rated</span>
          <span>🌍 Global Coverage</span>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-white px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Fill Out Application", icon: "📝" },
            { title: "Upload Documents", icon: "📑" },
            { title: "Pay Securely", icon: "💳" },
            { title: "Get Visa Delivered", icon: "✈️" },
          ].map((step, i) => (
            <Card key={i}>
              <CardContent className="flex flex-col items-center py-8">
                <span className="text-4xl mb-4">{step.icon}</span>
                <h3 className="font-semibold">{step.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Country Selector */}
      <section className="py-20 bg-blue-50 text-center px-6">
        <h2 className="text-3xl font-bold mb-6">Select Your Destination</h2>
        <div className="max-w-md mx-auto flex gap-2">
          <Input placeholder="Search country..." />
          <Button>Apply Now</Button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
          {[
            { title: "24/7 Support", icon: "📞" },
            { title: "99% Approval Rate", icon: "✅" },
            { title: "Secure Payments", icon: "🔒" },
            { title: "Expert Guidance", icon: "🎓" },
          ].map((item, i) => (
            <Card key={i}>
              <CardContent className="flex flex-col items-center py-8">
                <span className="text-4xl mb-4">{item.icon}</span>
                <h3 className="font-semibold">{item.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-blue-50 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">What Travelers Say</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { name: "Maria, Spain", text: "I got my Schengen visa in 3 days thanks to this service!" },
            { name: "Ahmed, UAE", text: "Super smooth process, highly recommended." },
            { name: "Liu, China", text: "The support team guided me step by step. Amazing experience!" },
          ].map((t, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <p className="mb-4 text-muted-foreground">“{t.text}”</p>
                <p className="font-semibold">{t.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>How long does it take to process?</AccordionTrigger>
            <AccordionContent>Processing times vary, but most visas are delivered within 2–7 business days.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is my payment secure?</AccordionTrigger>
            <AccordionContent>Yes, all transactions are encrypted and protected with SSL security.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>What if my visa is denied?</AccordionTrigger>
            <AccordionContent>Our team will help you re-apply or provide a full guidance for next steps.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-blue-600 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">Your Journey Starts Here</h2>
        <Button size="lg" variant="secondary">Apply for Your Visa Today</Button>
      </section>
    </main>
  )
}

