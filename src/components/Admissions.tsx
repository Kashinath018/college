import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, FileText, CheckCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Admissions = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Application Submitted!",
        description: "We'll review your application and contact you soon.",
      });
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  const admissionSteps = [
    {
      icon: FileText,
      title: "Submit Application",
      description: "Fill out the online application form with your details",
    },
    {
      icon: CheckCircle,
      title: "Eligibility Check",
      description: "Our team reviews your academic qualifications",
    },
    {
      icon: Calendar,
      title: "Entrance Exam",
      description: "Appear for the entrance examination",
    },
    {
      icon: CheckCircle,
      title: "Confirmation",
      description: "Receive admission confirmation and join us",
    },
  ];

  return (
    <section id="admissions" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
          <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            Admissions 2025
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            Start Your Engineering Journey
          </h2>
          <p className="text-lg text-muted-foreground">
            Applications are now open for B.Tech, M.Tech, and Ph.D programs. Join the next generation of innovators.
          </p>
        </div>

        {/* Admission Steps */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {admissionSteps.map((step, index) => (
            <div key={index} className="relative animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <Card className="border-none shadow-lg text-center h-full">
                <CardContent className="pt-8 pb-6 space-y-4">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center shadow-lg">
                    <step.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              {index < admissionSteps.length - 1 && (
                <ArrowRight className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 h-6 w-6 text-primary z-10" />
              )}
            </div>
          ))}
        </div>

        {/* Application Form */}
        <Card className="max-w-2xl mx-auto border-none shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Apply Now</CardTitle>
            <CardDescription>Fill in your details to start the admission process</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" placeholder="Enter your first name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" placeholder="Enter your last name" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" placeholder="your.email@example.com" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" required />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="program">Program *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select program" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="btech">B.Tech</SelectItem>
                      <SelectItem value="mtech">M.Tech</SelectItem>
                      <SelectItem value="phd">Ph.D</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cse">Computer Science & Engineering</SelectItem>
                      <SelectItem value="ece">Electronics & Communication</SelectItem>
                      <SelectItem value="me">Mechanical Engineering</SelectItem>
                      <SelectItem value="ce">Civil Engineering</SelectItem>
                      <SelectItem value="eee">Electrical Engineering</SelectItem>
                      <SelectItem value="aiml">AI & Machine Learning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="percentage">12th/Diploma Percentage *</Label>
                <Input id="percentage" type="number" min="0" max="100" step="0.01" placeholder="85.5" required />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-xl transition-all duration-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By submitting this form, you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Admissions;
