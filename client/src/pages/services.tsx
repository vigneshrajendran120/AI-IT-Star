import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Shield,
  Zap,
  BarChart3,
  Code2,
  ArrowRight,
  CheckCircle,
  Server,
  Database,
  Lock,
  Gauge,
  GitBranch,
  Container,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const services = [
  {
    id: "ai",
    icon: Brain,
    title: "AI Solutions",
    description: "Transform your business with cutting-edge artificial intelligence",
    features: [
      { icon: BarChart3, text: "Predictive Analytics" },
      { icon: Brain, text: "Natural Language Processing" },
      { icon: Code2, text: "Computer Vision" },
      { icon: Gauge, text: "AI Strategy Consulting" },
    ],
    details: "We help organizations implement AI solutions that drive real business value. From chatbots to predictive models, our team of experts delivers tailored solutions.",
  },
  {
    id: "devops",
    icon: Zap,
    title: "DevOps Automation",
    description: "Accelerate your development pipeline with modern DevOps practices",
    features: [
      { icon: GitBranch, text: "CI/CD Pipelines" },
      { icon: Container, text: "Docker & Kubernetes" },
      { icon: Server, text: "Infrastructure as Code" },
      { icon: Gauge, text: "Monitoring & Observability" },
    ],
    details: "Our DevOps experts help you build robust, automated pipelines that reduce deployment time and increase reliability. We work with all major cloud platforms.",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Services",
    description: "Migrate, optimize, and scale your cloud infrastructure",
    features: [
      { icon: Server, text: "Cloud Migration" },
      { icon: Database, text: "Multi-Cloud Architecture" },
      { icon: Gauge, text: "Cost Optimization" },
      { icon: Lock, text: "Hybrid Solutions" },
    ],
    details: "Whether you're on AWS, Azure, or GCP, we help you design and implement cloud architectures that scale with your business while keeping costs under control.",
  },
  {
    id: "security",
    icon: Shield,
    title: "Cybersecurity",
    description: "Protect your assets with enterprise-grade security solutions",
    features: [
      { icon: Lock, text: "Security Audits" },
      { icon: Shield, text: "Compliance (SOC2, GDPR)" },
      { icon: Gauge, text: "Threat Detection" },
      { icon: Server, text: "Incident Response" },
    ],
    details: "Our security team helps you identify vulnerabilities, implement best practices, and maintain compliance with industry standards.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-16">
        <section className="py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.div variants={fadeInUp}>
                <Badge variant="secondary" className="mb-4">Our Services</Badge>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-6">
                  Enterprise IT Solutions for the{" "}
                  <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Modern Era
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  From AI implementation to cloud migration, we provide comprehensive
                  technology solutions that drive business growth and innovation.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link href="/contact">
                    <Button size="lg" className="gap-2" data-testid="button-get-quote">
                      Get a Quote
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button size="lg" variant="outline" data-testid="button-try-free">
                      Try AI Assistant Free
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-16"
            >
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  variants={fadeInUp}
                  id={service.id}
                  className="scroll-mt-24"
                >
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                    <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                          <service.icon className="w-6 h-6 text-primary" />
                        </div>
                        <h2 className="font-display text-2xl md:text-3xl font-bold">
                          {service.title}
                        </h2>
                      </div>
                      <p className="text-lg text-muted-foreground mb-6">
                        {service.description}
                      </p>
                      <p className="text-muted-foreground mb-8">
                        {service.details}
                      </p>
                      <Link href="/contact">
                        <Button className="gap-2" data-testid={`button-learn-more-${service.id}`}>
                          Learn More
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>

                    <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {service.features.map((feature) => (
                          <Card key={feature.text} className="hover-elevate transition-all duration-300">
                            <CardContent className="p-4 flex items-center gap-3">
                              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
                                <feature.icon className="w-5 h-5 text-primary" />
                              </div>
                              <span className="font-medium text-sm">{feature.text}</span>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="text-center mb-12"
            >
              <motion.div variants={fadeInUp}>
                <h2 className="font-display text-3xl font-bold tracking-tight mb-4">
                  Why Choose Nexus AI?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  We combine deep technical expertise with a customer-first approach
                  to deliver solutions that actually work.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8"
            >
              {[
                {
                  title: "Expert Team",
                  description: "Our engineers come from top tech companies with decades of combined experience.",
                },
                {
                  title: "Proven Results",
                  description: "500+ successful projects delivered for startups and Fortune 500 companies alike.",
                },
                {
                  title: "24/7 Support",
                  description: "Round-the-clock support ensures your systems are always running smoothly.",
                },
              ].map((item) => (
                <motion.div key={item.title} variants={fadeInUp}>
                  <Card className="h-full text-center">
                    <CardHeader>
                      <div className="flex justify-center mb-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                          <CheckCircle className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {item.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Schedule a free consultation to discuss your project requirements
              and discover how we can help transform your IT infrastructure.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="gap-2" data-testid="button-schedule-call">
                  Schedule a Call
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
