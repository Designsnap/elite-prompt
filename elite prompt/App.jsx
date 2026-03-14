import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, Star, Users, BookOpen, Award, Zap, Brain, Rocket, Target, TrendingUp, Download } from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('foundation')

  const handleDownloadEbook = () => {
    // Create a link element and trigger download
    const link = document.createElement('a')
    link.href = '/free_ebook_bait.pdf'
    link.download = 'The-Prompt-That-Broke-ChatGPT.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const courses = {
    foundation: {
      title: "Prompt Engineering Foundations",
      price: "$197",
      duration: "4 Weeks",
      level: "Beginner to Intermediate",
      description: "Master the core architecture of professional prompt engineering",
      features: [
        "Elite Prompt Architecture Mastery",
        "The Six Pillars Deep Dive",
        "Digital Application Strategies",
        "Real-World Case Studies",
        "50+ Proven Templates",
        "Foundation Certification"
      ]
    },
    enhancement: {
      title: "Psychological Prompt Mastery",
      price: "$497",
      duration: "6 Weeks", 
      level: "Intermediate to Advanced",
      description: "Transform prompts into psychologically powerful tools",
      features: [
        "Storytelling Integration Mastery",
        "Command Intensification Techniques",
        "Emotional Amplification Strategies",
        "Advanced Psychology Integration",
        "Crisis Management Protocols",
        "Enhancement Certification"
      ]
    },
    quantum: {
      title: "Transcendent Prompt Engineering",
      price: "$997",
      duration: "8 Weeks",
      level: "Advanced to Expert", 
      description: "Achieve consciousness-level prompt engineering mastery",
      features: [
        "Quantum Storytelling Architecture",
        "Neurological Hijacking Protocols",
        "Reality Distortion Engineering",
        "Consciousness Compilation",
        "Singularity Preparation",
        "Quantum Master Certification"
      ]
    }
  }

  const ebooks = {
    basic: {
      title: "The Prompt That Broke ChatGPT",
      price: "FREE",
      description: "Foundation-level techniques that transform your AI interactions",
      type: "Lead Magnet"
    },
    professional: {
      title: "Complete Prompt Engineering Manual",
      price: "$97",
      description: "The complete system: Foundation + Enhancement + Quantum",
      type: "Professional Edition"
    },
    master: {
      title: "Prompt Engineering Mastery Bible",
      price: "$297",
      description: "Complete manual + bonus materials + implementation guides",
      type: "Master's Edition"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <Brain className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Prompt Engineering Mastery</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#courses" className="text-gray-700 hover:text-blue-600 transition-colors">Courses</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors">Success Stories</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            </nav>
            <Button className="bg-blue-600 hover:bg-blue-700">Get Started</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">
            Transform Your AI Results
          </Badge>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Master the Art of
            <span className="text-blue-600 block">Prompt Engineering</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            From foundation principles to quantum-level consciousness engineering. 
            Transform your AI interactions and unlock exponential results with our comprehensive mastery system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4">
              Start Your Journey
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4">
              Download Free E-Book
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
              <div className="text-gray-600">Students Transformed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">300%</div>
              <div className="text-gray-600">Average Result Improvement</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Student Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Your Prompts Are Costing You Results
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Most people are leaving massive value on the table with amateur prompting. 
              Every poorly crafted prompt is a missed opportunity for breakthrough results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-800">Vague Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-700">Generic prompts produce generic results. Without specific frameworks, you're gambling with AI responses.</p>
              </CardContent>
            </Card>
            
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-800">No Psychological Triggers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-700">Missing emotional engagement and persuasion psychology leaves results flat and unconvincing.</p>
              </CardContent>
            </Card>
            
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-800">Platform Ignorance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-700">One-size-fits-all prompts fail across different platforms and audiences. Context matters.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* E-books Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Start Your Transformation Today
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose your entry point into prompt engineering mastery. From free foundation techniques to complete system mastery.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 border-green-200 bg-white shadow-lg">
              <CardHeader className="text-center">
                <Badge className="mb-2 bg-green-100 text-green-800 border-green-200">
                  FREE DOWNLOAD
                </Badge>
                <CardTitle className="text-xl font-bold text-gray-900">
                  The Prompt That Broke ChatGPT
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Foundation-level techniques that transform your AI interactions
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-4">FREE</div>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Foundation Architecture Revealed</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Real Success Stories</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">24-Hour Challenge</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Universal Formula</span>
                  </li>
                </ul>
                <Button onClick={handleDownloadEbook} className="w-full bg-green-600 hover:bg-green-700 mb-2">
                  <Download className="h-4 w-4 mr-2" />
                  Download Free Guide
                </Button>
                <p className="text-xs text-gray-500">No email required</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 bg-white shadow-lg">
              <CardHeader className="text-center">
                <Badge className="mb-2 bg-blue-100 text-blue-800 border-blue-200">
                  PROFESSIONAL
                </Badge>
                <CardTitle className="text-xl font-bold text-gray-900">
                  Complete Prompt Engineering Manual
                </CardTitle>
                <CardDescription className="text-gray-600">
                  The complete system: Foundation + Enhancement + Quantum
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-4">$97</div>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Complete 3-Level System</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Psychological Techniques</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Quantum Methods</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Implementation Guides</span>
                  </li>
                </ul>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 mb-2">
                  Get Professional Edition
                </Button>
                <p className="text-xs text-gray-500">Instant download</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 bg-white shadow-lg">
              <CardHeader className="text-center">
                <Badge className="mb-2 bg-purple-100 text-purple-800 border-purple-200">
                  MASTER'S EDITION
                </Badge>
                <CardTitle className="text-xl font-bold text-gray-900">
                  Prompt Engineering Mastery Bible
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Complete manual + bonus materials + implementation guides
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-4">$297</div>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-purple-500" />
                    <span className="text-sm">Complete Manual + Bonuses</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-purple-500" />
                    <span className="text-sm">Template Libraries</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-purple-500" />
                    <span className="text-sm">Case Study Database</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-purple-500" />
                    <span className="text-sm">Certification Pathway</span>
                  </li>
                </ul>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 mb-2">
                  Get Master's Edition
                </Button>
                <p className="text-xs text-gray-500">Premium package</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Your Path to Prompt Mastery
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three progressive levels designed to take you from amateur to master. 
              Each course builds upon the previous, creating exponential skill development.
            </p>
          </div>

          {/* Course Tabs */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-lg p-1 shadow-sm border">
              {Object.keys(courses).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-6 py-3 rounded-md font-medium transition-all ${
                    activeTab === key
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Active Course Display */}
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-blue-200 shadow-lg">
              <CardHeader className="text-center pb-6">
                <div className="flex justify-center mb-4">
                  {activeTab === 'foundation' && <BookOpen className="h-12 w-12 text-blue-600" />}
                  {activeTab === 'enhancement' && <Zap className="h-12 w-12 text-blue-600" />}
                  {activeTab === 'quantum' && <Rocket className="h-12 w-12 text-blue-600" />}
                </div>
                <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
                  {courses[activeTab].title}
                </CardTitle>
                <CardDescription className="text-lg text-gray-600 mb-4">
                  {courses[activeTab].description}
                </CardDescription>
                <div className="flex justify-center items-center space-x-6 text-sm text-gray-500">
                  <span>{courses[activeTab].duration}</span>
                  <span>•</span>
                  <span>{courses[activeTab].level}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">What You'll Master:</h4>
                    <ul className="space-y-3">
                      {courses[activeTab].features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      {courses[activeTab].price}
                    </div>
                    <p className="text-gray-600 mb-6">One-time investment</p>
                    <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 mb-4">
                      Enroll Now
                    </Button>
                    <p className="text-sm text-gray-500">60-day money-back guarantee</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bundle Offer */}
          <div className="mt-16 max-w-4xl mx-auto">
            <Card className="border-2 border-yellow-300 bg-gradient-to-r from-yellow-50 to-orange-50 shadow-lg">
              <CardHeader className="text-center">
                <Badge className="mb-4 bg-yellow-200 text-yellow-800 border-yellow-300">
                  BEST VALUE
                </Badge>
                <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
                  Complete Mastery Bundle
                </CardTitle>
                <CardDescription className="text-lg text-gray-600">
                  All three courses + exclusive bonuses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="flex justify-center items-center space-x-4 mb-4">
                    <span className="text-2xl text-gray-500 line-through">$1,691</span>
                    <span className="text-5xl font-bold text-blue-600">$1,497</span>
                  </div>
                  <p className="text-green-600 font-semibold mb-6">Save $694 + Exclusive Bonuses</p>
                  <Button size="lg" className="bg-yellow-600 hover:bg-yellow-700 text-white px-12 py-4 text-lg">
                    Get Complete Bundle
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h3>
            <p className="text-xl text-gray-600">
              Real results from real students who transformed their AI interactions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Sarah Chen</CardTitle>
                <CardDescription>Marketing Director</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  "The psychological enhancement techniques increased our campaign engagement by 340%. 
                  Our prompts now feel like they read minds."
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Marcus Rodriguez</CardTitle>
                <CardDescription>Content Creator</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  "From 50K to 500K followers in 6 months using quantum-level prompting strategies. 
                  This isn't just education, it's transformation."
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">Dr. Emily Watson</CardTitle>
                <CardDescription>AI Consultant</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  "I've been working with AI for years, but this course revealed techniques I never knew existed. 
                  My consulting rates tripled."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">
                The Science Behind Prompt Mastery
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Our methodology combines cognitive psychology, neurolinguistics, and consciousness engineering 
                to create prompts that don't just instruct—they transform.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Target className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Foundation Architecture</h4>
                    <p className="text-gray-600">Professional frameworks that ensure consistent, reliable results</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Brain className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Psychological Enhancement</h4>
                    <p className="text-gray-600">Emotional triggers and persuasion psychology for maximum engagement</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Rocket className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Quantum Evolution</h4>
                    <p className="text-gray-600">Consciousness-level engineering that transcends traditional prompting</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">By the Numbers</h4>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Average Result Improvement</span>
                  <span className="text-2xl font-bold text-blue-600">300%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Student Success Rate</span>
                  <span className="text-2xl font-bold text-blue-600">94%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Course Completion Rate</span>
                  <span className="text-2xl font-bold text-blue-600">87%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Money-Back Requests</span>
                  <span className="text-2xl font-bold text-blue-600">&lt;2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your AI Results?
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join 50,000+ students who've mastered the art and science of prompt engineering. 
            Your breakthrough is one course away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
              Start Foundation Course
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4">
              Download Free E-Book
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Brain className="h-8 w-8 text-blue-400" />
                <h4 className="text-xl font-bold">Prompt Engineering Mastery</h4>
              </div>
              <p className="text-gray-400">
                Transform your AI interactions with professional prompt engineering mastery.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Courses</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Foundation Course</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enhancement Mastery</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Quantum Engineering</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Complete Bundle</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Resources</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Free E-Book</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Template Library</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Support</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Prompt Engineering Mastery. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

