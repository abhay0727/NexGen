import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, Shield, Zap, Users, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: TrendingUp,
      title: 'AI-Powered Predictions',
      description: 'Advanced machine learning algorithms analyze market patterns to provide accurate stock and sales predictions.',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Live data visualization and interactive charts to track your portfolio performance in real-time.',
    },
    {
      icon: Shield,
      title: 'Secure Platform',
      description: 'Enterprise-grade security with encrypted data transmission and secure user authentication.',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized for speed with instant data processing and responsive user interface.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Built by financial experts and data scientists with decades of trading experience.',
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized for excellence in financial technology and user experience design.',
    },
  ];

  const stats = [
    { value: '10M+', label: 'Data Points Analyzed' },
    { value: '94.3%', label: 'Prediction Accuracy' },
    { value: '50K+', label: 'Active Users' },
    { value: '24/7', label: 'Market Monitoring' },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="mx-auto w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center animate-glow mb-6">
          <BarChart3 className="w-10 h-10 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold gradient-text">About NexGen</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Empowering traders with cutting-edge AI technology for smarter investment decisions and superior market analysis.
        </p>
      </div>

      {/* Stats Section */}
      <Card className="glass-card">
        <CardContent className="p-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Mission Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-2xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              At NexGen, we believe that everyone deserves access to professional-grade trading tools and insights. Our mission is to democratize financial analytics through innovative AI technology.
            </p>
            <p className="text-muted-foreground">
              We combine deep market expertise with cutting-edge machine learning to deliver actionable insights that help our users make informed investment decisions.
            </p>
            <div className="flex gap-2">
              <Badge className="bg-primary/20 text-primary">Innovation</Badge>
              <Badge className="bg-success/20 text-success">Accuracy</Badge>
              <Badge className="bg-accent/20 text-accent">Reliability</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-2xl">Our Vision</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              To become the world's most trusted platform for AI-driven financial analytics, setting new standards for prediction accuracy and user experience in the fintech industry.
            </p>
            <p className="text-muted-foreground">
              We envision a future where every trader, from beginners to professionals, has access to intelligent tools that level the playing field and maximize investment potential.
            </p>
            <div className="flex gap-2">
              <Badge className="bg-warning/20 text-warning">Global</Badge>
              <Badge className="bg-destructive/20 text-destructive">Trusted</Badge>
              <Badge className="bg-muted/20 text-muted-foreground">Accessible</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Features Section */}
      <div>
        <h2 className="text-2xl font-bold text-center mb-8">Why Choose NexGen?</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="glass-card card-3d">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-2">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Technology Section */}
      <Card className="glass-card">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Technology Stack</CardTitle>
          <CardDescription>
            Built with modern technologies for optimal performance and reliability
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 text-center">
            <div className="p-4 rounded-lg bg-muted/20">
              <h3 className="font-semibold mb-2">Machine Learning</h3>
              <p className="text-sm text-muted-foreground">Advanced AI algorithms for market analysis</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20">
              <h3 className="font-semibold mb-2">Real-time Data</h3>
              <p className="text-sm text-muted-foreground">Live market feeds and instant updates</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20">
              <h3 className="font-semibold mb-2">Cloud Infrastructure</h3>
              <p className="text-sm text-muted-foreground">Scalable and secure cloud computing</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/20">
              <h3 className="font-semibold mb-2">Mobile First</h3>
              <p className="text-sm text-muted-foreground">Responsive design for all devices</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Company Info */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Company Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-semibold">Founded</h3>
              <p className="text-muted-foreground">2025</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Headquarters</h3>
              <p className="text-muted-foreground">India</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Team Size</h3>
              <p className="text-muted-foreground">150+ Professionals</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Industry</h3>
              <p className="text-muted-foreground">Financial Technology</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default About;