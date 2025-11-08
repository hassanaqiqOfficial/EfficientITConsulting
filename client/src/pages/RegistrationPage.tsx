import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function RegistrationPage() {
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    experience: "",
    paymentAmount: "",
    message: ""
  });

  const registrationMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/training-registrations", data);
    },
    onSuccess: () => {
      setStep(4);
    },
    onError: () => {
      toast({
        title: "Registration Failed",
        description: "Please check your information and try again.",
        variant: "destructive",
      });
    },
  });

  const courses = [
    "Cyber Security & Risk Management",
    "Artificial Intelligence",
    "Project Management",
    "E-Commerce & Cloud Computing",
    "IT Governance & Compliance",
    "Database Administration",
    "Network & Systems Administration",
    "Software Development (Java, .NET, SQL)"
  ];

  const handleNext = () => {
    console.log("Moving to next step", formData);
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registrationMutation.mutate(formData);
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const progress = (step / 3) * 100;

  if (step === 4) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center py-12 px-4">
        <Card className="max-w-md w-full text-center overflow-visible">
          <CardHeader>
            <div className="mx-auto mb-4">
              <CheckCircle2 className="h-16 w-16 text-primary" />
            </div>
            <CardTitle className="text-2xl">Registration Successful!</CardTitle>
            <CardDescription className="text-base">
              Thank you for registering. We'll contact you shortly with course details and next steps.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={() => {
                setStep(1);
                setFormData({
                  fullName: "",
                  email: "",
                  phone: "",
                  course: "",
                  experience: "",
                  paymentAmount: "",
                  message: ""
                });
              }} 
              data-testid="button-register-another"
            >
              Register Another Student
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">Training Registration</h1>
          <p className="text-base sm:text-lg text-muted-foreground px-4">
            Join our subsidized IT training program - Pay what you can afford
          </p>
        </div>

        <div className="mb-8">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            <span>Step {step} of 3</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
        </div>

        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle>
              {step === 1 && "Personal Information"}
              {step === 2 && "Course Selection"}
              {step === 3 && "Payment & Additional Info"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Tell us about yourself"}
              {step === 2 && "Choose your training program"}
              {step === 3 && "Complete your registration"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => updateFormData("fullName", e.target.value)}
                      required
                      data-testid="input-full-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      required
                      data-testid="input-email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      required
                      data-testid="input-phone"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="course">Select Course *</Label>
                    <Select value={formData.course} onValueChange={(value) => updateFormData("course", value)} required>
                      <SelectTrigger id="course" data-testid="select-course">
                        <SelectValue placeholder="Choose a training program" />
                      </SelectTrigger>
                      <SelectContent>
                        {courses.map((course) => (
                          <SelectItem key={course} value={course}>
                            {course}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">IT Experience Level *</Label>
                    <Select value={formData.experience} onValueChange={(value) => updateFormData("experience", value)} required>
                      <SelectTrigger id="experience" data-testid="select-experience">
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                        <SelectItem value="intermediate">Intermediate (1-3 years)</SelectItem>
                        <SelectItem value="advanced">Advanced (3+ years)</SelectItem>
                        <SelectItem value="none">No IT Experience</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="paymentAmount">Monthly Payment Amount (Pay What You Can Afford) *</Label>
                    <Input
                      id="paymentAmount"
                      type="number"
                      min="0"
                      placeholder="Enter amount in USD"
                      value={formData.paymentAmount}
                      onChange={(e) => updateFormData("paymentAmount", e.target.value)}
                      required
                      data-testid="input-payment-amount"
                    />
                    <p className="text-sm text-muted-foreground">
                      We offer subsidized pricing. Enter what you can afford - no amount is too small.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Information (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your career goals or any special requirements..."
                      value={formData.message}
                      onChange={(e) => updateFormData("message", e.target.value)}
                      rows={4}
                      data-testid="input-message"
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-6">
                {step > 1 && (
                  <Button type="button" variant="outline" onClick={handlePrevious} data-testid="button-previous">
                    Previous
                  </Button>
                )}
                <Button
                  type="submit"
                  className={step === 1 ? "ml-auto" : ""}
                  disabled={registrationMutation.isPending}
                  data-testid={step === 3 ? "button-submit" : "button-next"}
                >
                  {step === 3 && registrationMutation.isPending ? "Submitting..." : step === 3 ? "Submit Registration" : "Next"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
