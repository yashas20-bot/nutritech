import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  LineChart, 
  Leaf, 
  LayoutDashboard, 
  MessageSquare, 
  Droplets,
  PlusCircle
} from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-primary-green p-1.5 rounded">
              <span className="text-white font-bold text-lg">NT</span>
            </div>
            <span className="text-xl font-bold text-primary-green">NutriTech</span>
          </div>
          <div className="space-x-4">
            <Link to="/login">
              <Button variant="outline">Log in</Button>
            </Link>
            <Link to="/login">
              <Button>Sign up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="flex-1 flex items-center bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-dark mb-4">
                NutriTech
                <span className="block text-primary-green">Smart Farming Assistant</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Maximize your yield with data-driven insights. Monitor soil conditions, 
                track crop health, and receive AI-powered recommendations.
              </p>
              <div className="space-x-4">
                <Link to="/dashboard">
                  <Button size="lg" className="px-6">
                    <LayoutDashboard className="mr-2 h-5 w-5" />
                    Try Dashboard
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="px-6">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent-lime/30 rounded-full blur-3xl"></div>
              <div className="bg-gradient-to-br from-primary-green/10 to-accent-lime/20 rounded-xl shadow-lg p-6 space-y-4">
                <div className="flex items-center space-x-4">
                  <BarChart3 className="text-primary-green w-10 h-10" />
                  <div>
                    <h3 className="font-semibold text-text-dark">Real-time Data</h3>
                    <p className="text-sm text-gray-600">Continuous sensor monitoring</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Leaf className="text-primary-green w-10 h-10" />
                  <div>
                    <h3 className="font-semibold text-text-dark">AI Insights</h3>
                    <p className="text-sm text-gray-600">Smart crop recommendations</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Droplets className="text-primary-green w-10 h-10" />
                  <div>
                    <h3 className="font-semibold text-text-dark">Soil Analysis</h3>
                    <p className="text-sm text-gray-600">Advanced environmental tracking</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Smart Agriculture Solutions</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
              <div className="w-12 h-12 bg-primary-green/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-primary-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-time Analytics</h3>
              <p className="text-gray-600">Monitor soil conditions and crop health with real-time data visualization.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
              <div className="w-12 h-12 bg-primary-green/10 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="h-6 w-6 text-primary-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Recommendations</h3>
              <p className="text-gray-600">Receive AI-powered recommendations based on your crop and soil data.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
              <div className="w-12 h-12 bg-primary-green/10 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-primary-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Chat</h3>
              <p className="text-gray-600">Connect with agricultural experts and get answers to your questions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-green text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to grow smarter?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join farmers who are increasing yields by up to 25% with data-driven agriculture.
          </p>
          <Link to="/login">
            <Button size="lg" variant="secondary" className="bg-white text-primary-green hover:bg-gray-100">
              <PlusCircle className="mr-2 h-5 w-5" />
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-white p-1 rounded">
                  <span className="text-primary-green font-bold text-sm">NT</span>
                </div>
                <span className="font-bold">NutriTech</span>
              </div>
              <p className="text-gray-400 text-sm">
                Smart farming solutions for the modern agricultural industry.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Case Studies</a></li>
                <li><a href="#" className="hover:text-white">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} NutriTech. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
