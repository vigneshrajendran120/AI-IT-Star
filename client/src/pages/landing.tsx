import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Shield,
  Cpu,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Zap,
  Globe,
  Lock,
  BarChart3,
  Code2,
  MessageSquare,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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

const capabilities = [
  {
    icon: Brain,
    title: "AI Solutions",
    description: "Machine learning, NLP, and computer vision solutions tailored to your business needs.",
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description: "AWS, Azure, and GCP expertise for seamless cloud migration and optimization.",
  },
  {
    icon: Zap,
    title: "DevOps Automation",
    description: "CI/CD pipelines, Docker, Kubernetes, and infrastructure as code.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Enterprise security, compliance, and threat detection solutions.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transform raw data into actionable insights with advanced analytics.",
  },
  {
    icon: Code2,
    title: "Custom Development",
    description: "Full-stack application development with modern technologies.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO",
    company: "TechFlow Inc.",
    content: "Nexus AI transformed our infrastructure. Their DevOps expertise reduced our deployment time by 80%.",
    avatar: null,
  },
  {
    name: "Michael Roberts",
    role: "VP of Engineering",
    company: "DataDrive",
    content: "The AI solutions they implemented increased our customer retention by 35%. Exceptional team.",
    avatar: null,
  },
  {
    name: "Emily Watson",
    role: "Founder",
    company: "CloudFirst",
    content: "Professional, knowledgeable, and always available. Our cloud migration was seamless.",
    avatar: null,
  },
  {
    name: "David Kim",
    role: "Head of Security",
    company: "SecureBank",
    content: "Their security audit revealed vulnerabilities we never knew existed. Worth every penny.",
    avatar: null,
  },
];

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "99.9%", label: "Uptime Guaranteed" },
  { value: "50+", label: "Enterprise Clients" },
  { value: "24/7", label: "Support Available" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-16">
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 dark:from-primary/10 dark:to-accent/5" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <motion.div variants={fadeInUp} className="space-y-8">
                <Badge variant="secondary" className="gap-2">
                  <Sparkles className="w-3 h-3" />
                  AI-Powered IT Solutions
                </Badge>
                
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                  Transform Your Business with{" "}
                  <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Intelligent Technology
                  </span>
                </h1>

                <p className="text-lg text-muted-foreground max-w-lg">
                  Enterprise-grade AI solutions, cloud infrastructure, and DevOps expertise. 
                  We help startups and Fortune 500 companies build the future.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Link href="/register">
                    <Button size="lg" className="gap-2" data-testid="button-hero-cta">
                      Get Started Free
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" data-testid="button-hero-contact">
                      Schedule Demo
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Avatar key={i} className="w-8 h-8 border-2 border-background">
                        <AvatarFallback className="text-xs bg-muted">
                          {String.fromCharCode(64 + i)}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Trusted by <span className="font-semibold text-foreground">500+</span> companies worldwide
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="relative hidden lg:block"
              >
                <div className="relative bg-card rounded-2xl border border-border p-6 shadow-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                      <MessageSquare className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">AI Assistant</h3>
                      <p className="text-xs text-muted-foreground">Always here to help</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-muted text-xs">U</AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-lg rounded-tl-none p-3 max-w-[80%]">
                        <p className="text-sm">How can I optimize my Kubernetes deployment?</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3 justify-end">
                      <div className="bg-primary text-primary-foreground rounded-lg rounded-tr-none p-3 max-w-[80%]">
                        <p className="text-sm">I can help with that! Let me analyze your current setup and suggest optimizations for resource allocation, scaling policies, and pod distribution...</p>
                      </div>
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                          <Cpu className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    <span>Powered by GPT-5</span>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 bg-card rounded-xl border border-border p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">24/7 Available</span>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 bg-card rounded-xl border border-border p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium">Enterprise Security</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="py-12 border-y border-border bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-3xl md:text-4xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="text-center mb-16"
            >
              <motion.div variants={fadeInUp}>
                <Badge variant="secondary" className="mb-4">Our Capabilities</Badge>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  End-to-End IT Solutions
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  From AI implementation to cloud infrastructure, we provide comprehensive
                  technology solutions for modern enterprises.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {capabilities.map((capability) => (
                <motion.div key={capability.title} variants={fadeInUp}>
                  <Card className="h-full group hover-elevate transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                        <capability.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{capability.title}</h3>
                      <p className="text-muted-foreground text-sm">{capability.description}</p>
                    </CardContent>
                  </Card>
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
              className="text-center mb-16"
            >
              <motion.div variants={fadeInUp}>
                <Badge variant="secondary" className="mb-4">Try It Now</Badge>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  Experience Our AI Assistant
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Get instant answers to your IT and DevOps questions.
                  Our AI assistant is trained on enterprise best practices.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-2xl mx-auto"
            >
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-muted/50 p-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Nexus AI Assistant</h3>
                        <p className="text-xs text-muted-foreground">Expert in IT, DevOps, Cloud & Security</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4 min-h-[200px]">
                    <div className="flex gap-3">
                      <Avatar className="w-8 h-8 shrink-0">
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                          <Cpu className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-lg rounded-tl-none p-4">
                        <p className="text-sm">
                          Hello! I'm your AI IT consultant. I can help you with:
                        </p>
                        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                          <li className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            Cloud architecture and migration
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            DevOps and CI/CD pipelines
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            Security best practices
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            AI/ML implementation strategies
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-border">
                    <Link href="/register">
                      <Button className="w-full gap-2" data-testid="button-try-ai">
                        Try It Free
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="text-center mb-16"
            >
              <motion.div variants={fadeInUp}>
                <Badge variant="secondary" className="mb-4">Testimonials</Badge>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  Trusted by Industry Leaders
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  See what our clients say about working with Nexus AI Solutions.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 gap-6"
            >
              {testimonials.map((testimonial, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <p className="text-muted-foreground mb-6 italic">
                        "{testimonial.content}"
                      </p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {testimonial.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-sm">{testimonial.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {testimonial.role}, {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-foreground/5 to-transparent" />
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 
                variants={fadeInUp}
                className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-6"
              >
                Ready to Transform Your Business?
              </motion.h2>
              <motion.p 
                variants={fadeInUp}
                className="text-lg opacity-90 mb-8 max-w-2xl mx-auto"
              >
                Join hundreds of companies already leveraging our AI-powered solutions.
                Get started today with a free consultation.
              </motion.p>
              <motion.div 
                variants={fadeInUp}
                className="flex flex-wrap items-center justify-center gap-4"
              >
                <Link href="/register">
                  <Button 
                    size="lg" 
                    variant="secondary"
                    className="gap-2"
                    data-testid="button-cta-register"
                  >
                    Start Free Trial
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                    data-testid="button-cta-contact"
                  >
                    Contact Sales
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
