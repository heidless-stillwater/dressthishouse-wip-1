import { ContactForm } from "@/components/contact/contact-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const faqs = [
    {
        question: "What image formats are supported?",
        answer: "We support JPEG, PNG, and WebP formats. For best results, use high-resolution images."
    },
    {
        question: "How long does a transformation take?",
        answer: "Most transformations are completed within 30-60 seconds. This can vary based on server load and image complexity."
    },
    {
        question: "Can I use this for commercial purposes?",
        answer: "Please refer to our terms of service for details on commercial usage of the transformed images."
    },
    {
        question: "Is my data secure?",
        answer: "Yes, we prioritize your privacy. All your data, including uploaded and transformed images, is private to your account and stored securely."
    }
]

export default function ContactPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-headline text-3xl font-bold md:text-4xl">Contact Us</h1>
        <p className="text-muted-foreground mt-2">Have a question or feedback? We&apos;d love to hear from you.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
                <ContactForm />
            </CardContent>
        </Card>

        <div className="space-y-4">
            <h2 className="font-headline text-2xl font-semibold">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </div>
    </div>
  );
}
