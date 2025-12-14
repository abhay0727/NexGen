import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Headphones, Users } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'support@nexgen.com',
      description: 'Send us an email anytime',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91-9874561231',
      description: 'Mon-Fri from 8am to 6pm IST',
    },
    {
      icon: MapPin,
      title: 'Office',
      value: '123 Wall Street, CH',
      description: 'Visit our headquarters',
    },
    {
      icon: Clock,
      title: 'Support Hours',
      value: '24/7',
      description: 'We are always here to help',
    },
  ];

  const supportOptions = [
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Chat with our support team in real-time',
      badge: 'Available Now',
      badgeColor: 'bg-success/20 text-success',
    },
    {
      icon: Headphones,
      title: 'Phone Support',
      description: 'Speak directly with our technical experts',
      badge: 'Premium',
      badgeColor: 'bg-primary/20 text-primary',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Join our community of traders and experts',
      badge: 'Free',
      badgeColor: 'bg-accent/20 text-accent',
    },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold gradient-text">Contact Us</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Have questions about NexGen? We're here to help. Reach out to our team and we'll respond as soon as possible.
        </p>
      </div>

      {/* Contact Form & Info */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Contact Form */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Send className="w-5 h-5" />
              Send us a Message
            </CardTitle>
            <CardDescription>
              Fill out the form below and we'll get back to you within 24 hours
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-background/50"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="min-h-32 bg-background/50"
                />
              </div>
              <Button type="submit" className="w-full btn-primary">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl">Get in Touch</CardTitle>
              <CardDescription>
                Multiple ways to reach our team
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold">{info.title}</h3>
                    <p className="font-medium text-foreground">{info.value}</p>
                    <p className="text-sm text-muted-foreground">{info.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Support Options */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Support Options</CardTitle>
              <CardDescription>
                Choose the best way to get help
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {supportOptions.map((option, index) => (
                <div key={index} className="p-4 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <option.icon className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold">{option.title}</h3>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </div>
                    <Badge className={option.badgeColor} variant="secondary">
                      {option.badge}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* FAQ Section */}
      <Card className="glass-card">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
          <CardDescription>
            Quick answers to common questions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/20">
                <h3 className="font-semibold mb-2">How accurate are your predictions?</h3>
                <p className="text-sm text-muted-foreground">
                  Our AI models achieve an average accuracy rate of 94.3% based on historical data analysis and continuous learning algorithms.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/20">
                <h3 className="font-semibold mb-2">Is my data secure?</h3>
                <p className="text-sm text-muted-foreground">
                  Yes, we use enterprise-grade encryption and follow industry-standard security practices to protect your data.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/20">
                <h3 className="font-semibold mb-2">What markets do you cover?</h3>
                <p className="text-sm text-muted-foreground">
                  We provide analysis for major stock exchanges including NYSE, NASDAQ, and international markets.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/20">
                <h3 className="font-semibold mb-2">Do you offer mobile apps?</h3>
                <p className="text-sm text-muted-foreground">
                  Our platform is fully responsive and works seamlessly on all devices. Native mobile apps are coming soon.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/20">
                <h3 className="font-semibold mb-2">What's included in the free plan?</h3>
                <p className="text-sm text-muted-foreground">
                  Access to basic analytics, limited predictions, and community features. Premium plans offer advanced tools.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/20">
                <h3 className="font-semibold mb-2">How do I get started?</h3>
                <p className="text-sm text-muted-foreground">
                  Simply create an account, complete your profile, and start exploring our analytics dashboard.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Contact;