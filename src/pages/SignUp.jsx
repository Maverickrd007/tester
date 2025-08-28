// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Button } from "../components/ui/button";
// import { Input } from "../components/ui/input";
// import { Label } from "../components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
// import { Separator } from "../components/ui/separator";
// import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
// import AllianceLogo from "../components/AllianceLogo";
// import GoogleIcon from "../components/GoogleIcon";
// import { Link } from "react-router-dom";

// const SignUp = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     confirmPassword: ""
//   });

//   const handleSignUp = (e) => {
//     e.preventDefault();
//     console.log("Sign up attempt:", formData);
//   };

//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div className="min-h-screen flex flex-col lg:flex-row">
//       {/* Left Section - Campus & Branding */}
//       <motion.div 
//         className="campus-section flex-1 min-h-[40vh] lg:min-h-screen flex flex-col justify-between"
//         initial={{ x: -100, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//       >
//         <div className="campus-overlay"></div>
        
//         {/* Alliance Logo */}
//         <motion.div 
//           className="logo-container"
//           initial={{ y: -50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//         >
//           <AllianceLogo />
//         </motion.div>

//         {/* Campus Image & Welcome Text */}
//         <motion.div 
//           className="relative z-10 p-8 text-white"
//           initial={{ y: 50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//         >
//           <div className="max-w-lg">
//             <motion.h1 
//               className="text-4xl lg:text-5xl font-bold mb-6 text-balance leading-tight"
//               initial={{ y: 30, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ duration: 0.6, delay: 0.6 }}
//             >
//               Join Alliance University
//             </motion.h1>
//             <motion.p 
//               className="text-xl text-blue-100 text-balance leading-relaxed"
//               initial={{ y: 30, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ duration: 0.6, delay: 0.8 }}
//             >
//               Begin your academic journey with us. Create your account and unlock access to world-class education and opportunities.
//             </motion.p>
//           </div>
//         </motion.div>

//         {/* Campus Background Image */}
//         <motion.div 
//           className="absolute inset-0 opacity-30"
//           initial={{ scale: 1.1, opacity: 0 }}
//           animate={{ scale: 1, opacity: 0.3 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//         >
//           <img 
//              src="https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2574&q=80"
//              alt="Alliance University Campus"
//              className="w-full h-full object-cover"
//           />
//         </motion.div>
//       </motion.div>

//       {/* Right Section - Authentication */}
//       <motion.div 
//         className="flex-1 flex items-center justify-center p-6 lg:p-8 bg-gray-50 min-h-[60vh] lg:min-h-screen"
//         initial={{ x: 100, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
//       >
//         <motion.div 
//           className="w-full max-w-md"
//           initial={{ y: 50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.6, delay: 0.5 }}
//         >
//           <Card className="auth-card">
//             <CardHeader className="text-center pb-6">
//               <motion.div
//                 initial={{ y: 20, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.5, delay: 0.7 }}
//               >
//                 <CardTitle className="auth-heading">
//                   Create Account
//                 </CardTitle>
//                 <CardDescription className="auth-subtitle">
//                   Enter your details to create your account
//                 </CardDescription>
//               </motion.div>
//             </CardHeader>

//             <CardContent className="space-y-6">
//               <form onSubmit={handleSignUp} className="space-y-6">
//                 {/* Full Name Field */}
//                 <motion.div 
//                   className="space-y-2"
//                   initial={{ x: -20, opacity: 0 }}
//                   animate={{ x: 0, opacity: 1 }}
//                   transition={{ duration: 0.5, delay: 0.9 }}
//                 >
//                   <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
//                     Full Name
//                   </Label>
//                   <div className="relative">
//                     <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
//                     <Input
//                       id="fullName"
//                       type="text"
//                       placeholder="Enter your full name"
//                       value={formData.fullName}
//                       onChange={(e) => handleInputChange("fullName", e.target.value)}
//                       className="auth-input pl-10"
//                       required
//                     />
//                   </div>
//                 </motion.div>

//                 {/* Email Field */}
//                 <motion.div 
//                   className="space-y-2"
//                   initial={{ x: -20, opacity: 0 }}
//                   animate={{ x: 0, opacity: 1 }}
//                   transition={{ duration: 0.5, delay: 1.1 }}
//                 >
//                   <Label htmlFor="email" className="text-sm font-medium text-gray-700">
//                     Email Address
//                   </Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="Enter your email"
//                       value={formData.email}
//                       onChange={(e) => handleInputChange("email", e.target.value)}
//                       className="auth-input pl-10"
//                       required
//                     />
//                   </div>
//                 </motion.div>

//                 {/* Password Field */}
//                 <motion.div 
//                   className="space-y-2"
//                   initial={{ x: -20, opacity: 0 }}
//                   animate={{ x: 0, opacity: 1 }}
//                   transition={{ duration: 0.5, delay: 1.3 }}
//                 >
//                   <Label htmlFor="password" className="text-sm font-medium text-gray-700">
//                     Password
//                   </Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
//                     <Input
//                       id="password"
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Create a password"
//                       value={formData.password}
//                       onChange={(e) => handleInputChange("password", e.target.value)}
//                       className="auth-input pl-10 pr-10"
//                       required
//                     />
//                     <motion.button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
//                       whileHover={{ scale: 1.1 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-5 w-5" />
//                       ) : (
//                         <Eye className="h-5 w-5" />
//                       )}
//                     </motion.button>
//                   </div>
//                 </motion.div>

//                 {/* Confirm Password Field */}
//                 <motion.div 
//                   className="space-y-2"
//                   initial={{ x: -20, opacity: 0 }}
//                   animate={{ x: 0, opacity: 1 }}
//                   transition={{ duration: 0.5, delay: 1.5 }}
//                 >
//                   <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
//                     Confirm Password
//                   </Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
//                     <Input
//                       id="confirmPassword"
//                       type={showConfirmPassword ? "text" : "password"}
//                       placeholder="Confirm your password"
//                       value={formData.confirmPassword}
//                       onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
//                       className="auth-input pl-10 pr-10"
//                       required
//                     />
//                     <motion.button
//                       type="button"
//                       onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                       className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
//                       whileHover={{ scale: 1.1 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       {showConfirmPassword ? (
//                         <EyeOff className="h-5 w-5" />
//                       ) : (
//                         <Eye className="h-5 w-5" />
//                       )}
//                     </motion.button>
//                   </div>
//                 </motion.div>

//                 {/* Sign Up Button */}
//                 <motion.div
//                   initial={{ y: 20, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ duration: 0.5, delay: 1.7 }}
//                 >
//                   <motion.div
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                   >
//                     <Button type="submit" className="auth-button">
//                       Create Account
//                     </Button>
//                   </motion.div>
//                 </motion.div>
//               </form>

//               {/* Divider */}
//               <motion.div 
//                 className="relative my-6"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.5, delay: 1.9 }}
//               >
//                 <Separator />
//                 <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-sm text-gray-500">
//                   or continue with
//                 </span>
//               </motion.div>

//               {/* Google Sign Up */}
//               <motion.div
//                 initial={{ y: 20, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.5, delay: 2.1 }}
//               >
//                 <motion.div
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   <Button type="button" variant="outline" className="google-button">
//                     <GoogleIcon />
//                     Continue with Google
//                   </Button>
//                 </motion.div>
//               </motion.div>

//               {/* Sign In Link */}
//               <motion.div 
//                 className="text-center pt-4"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.5, delay: 2.3 }}
//               >
//                 <p className="text-sm text-gray-600">
//                   Already have an account?{" "}
//                   <Link to="/">
//                     <motion.span 
//                       className="text-alliance-navy hover:text-alliance-navy/80 font-semibold transition-colors"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       Sign In
//                     </motion.span>
//                   </Link>
//                 </p>
//               </motion.div>
//             </CardContent>
//           </Card>
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// };

// export default SignUp;

import { useState } from "react";
import { motion } from "framer-motion";
// import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import AllianceLogo from "../components/AllianceLogo";
import GoogleIcon from "../components/GoogleIcon";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleSignUp = (e) => {
    e.preventDefault();
    console.log("Sign up attempt:", formData);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-r from-indigo-50 via-white to-indigo-50">
      {/* Left Section - Branding */}
      <motion.div 
        className="campus-section flex-1 min-h-[40vh] lg:min-h-screen flex flex-col justify-between p-8 bg-indigo-600 relative overflow-hidden"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="campus-overlay absolute inset-0 bg-gradient-to-br from-indigo-800 via-indigo-700 to-indigo-600 opacity-90"></div>
        
        <motion.div 
          className="logo-container relative z-10"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <AllianceLogo />
        </motion.div>

        <motion.div 
          className="relative z-10 p-4 text-white max-w-lg"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.h1 
            className="text-5xl font-extrabold mb-6 tracking-tight leading-snug drop-shadow-md"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Join Alliance University
          </motion.h1>
          <motion.p 
            className="text-xl text-indigo-200 tracking-wide drop-shadow-sm"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Begin your academic journey with us. Create your account and unlock access to world-class education and opportunities.
          </motion.p>
        </motion.div>

        <motion.div
          className="absolute inset-0 opacity-30 pointer-events-none"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.35 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <img 
            src="https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2574&q=80"
            alt="Alliance University Campus"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>

      {/* Right Section - Form */}
      <motion.div 
        className="flex-1 flex items-center justify-center p-8 bg-white min-h-[60vh] lg:min-h-screen shadow-lg"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      >
        <motion.div 
          className="w-full max-w-md"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="auth-card rounded-xl shadow-xl border border-gray-200">
            <CardHeader className="text-center pb-8">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <CardTitle className="text-3xl font-extrabold text-gray-900 tracking-tight">
                  Create Account
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg mt-2 leading-relaxed">
                  Enter your details to create your account
                </CardDescription>
              </motion.div>
            </CardHeader>

            <CardContent className="space-y-8">
              <form onSubmit={handleSignUp} className="space-y-6">
                {/* Full Name Field */}
                <motion.div 
                  className="space-y-2"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                >
                  <Label htmlFor="fullName" className="text-sm font-semibold text-gray-800">
                    Full Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      className="auth-input pl-10 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm"
                      required
                    />
                  </div>
                </motion.div>

                {/* Email Field */}
                <motion.div 
                  className="space-y-2"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                >
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-800">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="auth-input pl-10 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm"
                      required
                    />
                  </div>
                </motion.div>

                {/* Password Field */}
                <motion.div 
                  className="space-y-2 relative"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                >
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-800">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      className="auth-input pl-10 pr-10 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm"
                      required
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </motion.button>
                  </div>
                </motion.div>

                {/* Confirm Password Field */}
                <motion.div 
                  className="space-y-2 relative"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.5 }}
                >
                  <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-800">
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                      className="auth-input pl-10 pr-10 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm"
                      required
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </motion.button>
                  </div>
                </motion.div>

                {/* Sign Up Button */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.7 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <button type="submit" className="auth-button w-full py-3 rounded-md font-semibold bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 transition focus:ring-4 focus:ring-indigo-300">
                      Create Account
                    </button>
                  </motion.div>
                </motion.div>
              </form>

              {/* Divider */}
              <motion.div 
                className="relative my-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.9 }}
              >
                <Separator />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-sm text-gray-500">
                  or continue with
                </span>
              </motion.div>

              {/* Google Sign Up */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 2.1 }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button type="button" variant="outline" className="google-button w-full py-3 rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50 transition flex items-center justify-center gap-2 font-semibold">
                    <GoogleIcon />
                    Continue with Google
                  </button>
                </motion.div>
              </motion.div>

              {/* Sign In Link */}
              <motion.div 
                className="text-center pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 2.3 }}
              >
                <p className="text-sm text-gray-600">
                  Already have an account?{" "}
                  <Link to="/">
                    <motion.span 
                      className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Sign In
                    </motion.span>
                  </Link>
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SignUp;
