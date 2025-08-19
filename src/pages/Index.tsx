
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import AllianceLogo from "@/components/AllianceLogo";
import GoogleIcon from "@/components/GoogleIcon";

const Index = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Section - Campus & Branding */}
      <div className="campus-section flex-1 min-h-[40vh] lg:min-h-screen flex flex-col justify-between">
        <div className="campus-overlay"></div>
        
        {/* Alliance Logo */}
        <div className="logo-container">
          <AllianceLogo />
        </div>

        {/* Campus Image & Welcome Text */}
        <div className="relative z-10 p-8 text-white animate-fade-in">
          <div className="max-w-lg">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance leading-tight">
              Welcome to Alliance University
            </h1>
            <p className="text-xl text-blue-100 text-balance leading-relaxed">
              Discover excellence in education. Access your student portal and unlock your academic journey with us.
            </p>
          </div>
        </div>

        {/* Campus Background Image */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2574&q=80"
            alt="Alliance University Campus"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Right Section - Authentication */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-8 bg-gray-50 min-h-[60vh] lg:min-h-screen">
        <div className="w-full max-w-md animate-fade-in">
          <Card className="auth-card">
            <CardHeader className="text-center pb-6">
              <CardTitle className="auth-heading">
                Sign In
              </CardTitle>
              <CardDescription className="auth-subtitle">
                Enter your credentials to access your account
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-6">
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="auth-input pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="auth-input pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="text-right">
                  <button
                    type="button"
                    className="text-sm text-alliance-navy hover:text-alliance-navy/80 font-medium transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Login Button */}
                <Button type="submit" className="auth-button">
                  Sign In
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <Separator />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-sm text-gray-500">
                  or continue with
                </span>
              </div>

              {/* Google Sign In */}
              <Button type="button" variant="outline" className="google-button">
                <GoogleIcon />
                Continue with Google
              </Button>

              {/* Sign Up Link */}
              <div className="text-center pt-4">
                <p className="text-sm text-gray-600">
                  Don't have an account?{" "}
                  <button className="text-alliance-navy hover:text-alliance-navy/80 font-semibold transition-colors">
                    Sign Up
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
