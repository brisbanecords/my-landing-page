import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Briefcase,
  Award,
  Download,
  Send,
  Calendar,
  Users,
  Shield,
  FileText,
  Laptop
} from "lucide-react";
import { useState } from "react";

export default function ResumeLandingPage() {
  const [activeTab, setActiveTab] = useState('experience');

  const experience = [
    {
      title: "Personal Lines Insurance - Virtual Assistant",
      company: "Haymes Insurance Agency",
      period: "December 2024 - August 2025",
      description: "Manage and clear daily backlogs in QQ Catalyst and AgencyZoom. Prepare and process insurance quotes accurately and on time.",
      achievements: [
        "Handle new business intake by reviewing, organizing, and entering client data",
        "Maintain and update records to ensure compliance and accuracy",
        "Support policy issuance through detailed documentation and data management"
      ],
      icon: Shield
    },
    {
      title: "Customer Service Representative - Healthcare Account",
      company: "Sutherland - Horizon BCBSNJ",
      period: "October 2023 - October 2024",
      description: "Verified provider and member information in compliance with HIPAA before releasing claim details.",
      achievements: [
        "Processed and resolved provider claims with accuracy and compliance",
        "Assisted with claim status, billing inquiries, and system access issues",
        "Handled inbound calls and back-office tasks for timely resolution"
      ],
      icon: Users
    },
    {
      title: "Customer Service Representative - Healthcare Account",
      company: "VXI Global Holdings Inc.",
      period: "January 2023 - September 2023",
      description: "Provided timely support for trip issues and solutions with effective communication.",
      achievements: [
        "Documented and tracked customer inquiries for issue tracking and improvement",
        "Ensured positive customer experiences through effective follow-up",
        "Assisted members in booking rides to medical appointments with advance planning"
      ],
      icon: FileText
    }
  ];

  const skills = [
    { name: "Customer Service", level: 95 },
    { name: "Computer Literacy", level: 90 },
    { name: "English Fluency", level: 95 },
    { name: "Communication", level: 90 },
    { name: "Organization", level: 88 },
    { name: "Time Management", level: 85 },
    { name: "Multitasking", level: 87 },
    { name: "Adaptability", level: 92 }
  ];

  const education = [
    {
      degree: "TVL - Front Office Services",
      school: "F. Bangoy National Highschool",
      period: "2023 - 2025",
      icon: GraduationCap
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 to-secondary/20 py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="w-40 h-40 lg:w-56 lg:h-56 rounded-full bg-primary/30 flex items-center justify-center">
                    <span className="text-6xl lg:text-7xl font-bold text-primary">BC</span>
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
                  <Award className="h-6 w-6" />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="lg:col-span-2 text-center lg:text-left">
              <Badge variant="secondary" className="mb-4">PROFESSIONAL VIRTUAL ASSISTANT</Badge>
              <h1 className="text-4xl lg:text-6xl font-black text-foreground mb-4">
                Brisbane <span className="text-primary">Cordero</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground mb-6 leading-relaxed">
                Customer Service Representative & Virtual Assistant specializing in healthcare and insurance services
              </p>
              
              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>brisbanecordero46@gmail.com</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>+639635580460</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Davao City, Davao Del Sur</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <Send className="mr-2 h-4 w-4" />
                  Contact Me
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto">
            <button
              onClick={() => setActiveTab('experience')}
              className={`flex-1 py-4 px-6 text-sm font-medium transition-colors ${
                activeTab === 'experience'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Briefcase className="h-4 w-4 inline mr-2" />
              Experience
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`flex-1 py-4 px-6 text-sm font-medium transition-colors ${
                activeTab === 'skills'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Laptop className="h-4 w-4 inline mr-2" />
              Skills
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex-1 py-4 px-6 text-sm font-medium transition-colors ${
                activeTab === 'education'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <GraduationCap className="h-4 w-4 inline mr-2" />
              Education
            </button>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Experience Tab */}
          {activeTab === 'experience' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-foreground mb-8">Professional Experience</h2>
              {experience.map((job, index) => (
                <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-foreground">{job.title}</CardTitle>
                        <CardDescription className="text-lg text-primary font-semibold">{job.company}</CardDescription>
                      </div>
                      <job.icon className="h-8 w-8 text-primary mt-1" />
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{job.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{job.description}</p>
                    <div className="space-y-2">
                      {job.achievements.map((achievement, achievementIndex) => (
                        <div key={achievementIndex} className="flex items-start">
                          <div className="h-2 w-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                          <span className="text-foreground">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Skills Tab */}
          {activeTab === 'skills' && (
            <div>
              <h2 className="text-3xl font-black text-foreground mb-8">Professional Skills</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {skills.map((skill, index) => (
                  <Card key={index} className="border-border">
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-foreground">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* Additional Skills */}
              <Card className="mt-8 border-border">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-foreground">Key Strengths</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Detail-oriented", "Adaptable", "Quick Learner", 
                      "Professional Work Ethics", "Pressure Management",
                      "Accuracy Focus", "Compliance Awareness", "Documentation"
                    ].map((strength, index) => (
                      <Badge key={index} variant="secondary" className="text-sm">
                        {strength}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Education Tab */}
          {activeTab === 'education' && (
            <div>
              <h2 className="text-3xl font-black text-foreground mb-8">Education</h2>
              {education.map((edu, index) => (
                <Card key={index} className="border-border">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-foreground">{edu.degree}</CardTitle>
                        <CardDescription className="text-lg text-primary font-semibold">{edu.school}</CardDescription>
                      </div>
                      <edu.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{edu.period}</span>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-foreground mb-4">Ready to Work Together?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            I'm passionate about delivering exceptional service and contributing to team success. 
            Let's discuss how I can help your organization achieve its goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Mail className="mr-2 h-4 w-4" />
              Send Message
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Phone className="mr-2 h-4 w-4" />
              Schedule Call
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground">
            © 2025 Brisbane Cordero. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Professional Virtual Assistant & Customer Service Representative
          </p>
        </div>
      </footer>
    </main>
  );
}
