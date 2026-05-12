"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Lock, Mail, User, Activity, FileText } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    description: ""
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      toast.success("Account created successfully!");
      router.push("/login");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 flex items-center justify-center min-h-[90vh]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl bg-white rounded-[2.5rem] border border-border p-12 shadow-2xl"
      >
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl mb-6">
            F
          </div>
          <h1 className="text-4xl font-bold text-primary mb-3">Apply for Access</h1>
          <p className="text-muted-foreground text-lg">Join the world's most trusted fertilizer B2B network</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-primary ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:ring-2 focus:ring-accent outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-primary ml-1">Work Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@company.com" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:ring-2 focus:ring-accent outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-primary ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:ring-2 focus:ring-accent outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-primary ml-1">Age</label>
            <div className="relative">
              <Activity className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input 
                type="number" 
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="30" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:ring-2 focus:ring-accent outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-primary ml-1">Description</label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 text-muted-foreground" size={20} />
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell us about yourself..." 
                rows={3}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:ring-2 focus:ring-accent outline-none transition-all resize-none"
              ></textarea>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4 pt-4">
            <button disabled={loading} className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-xl hover:bg-accent transition-all flex items-center justify-center gap-2 group shadow-lg disabled:opacity-50">
              {loading ? "Submitting..." : "Submit Application"}
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-xs text-center text-muted-foreground leading-relaxed">
              By submitting this form, you agree to our <Link href="/terms" className="underline font-medium">Terms of Service</Link> and <Link href="/privacy" className="underline font-medium">Privacy Policy</Link>. Our team will review your application within 24 hours.
            </p>
          </div>
        </form>

        <div className="mt-10 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-primary hover:text-accent">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
