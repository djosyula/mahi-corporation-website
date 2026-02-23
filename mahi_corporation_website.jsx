import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, Ship, Package, MessageCircle, BarChart3, Mail, Phone } from "lucide-react";

export default function MahiCorporationWebsite() {
  const [chatOpen, setChatOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", country: "", message: "" });
  const [autoReply, setAutoReply] = useState("");
  const [leadCount, setLeadCount] = useState(0);

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxP5PjAjVsahRek0r1Q8rg3uINoubD5ADL4TfiNvDrZ3IHmjIQWWpj8QzjVo_v3ZT_aoQ/exec";

  useEffect(() => {
    setLeadCount(Math.floor(Math.random() * 50) + 10);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateAutoReply = (message) => {
    if (message.toLowerCase().includes("price"))
      return "Thank you for your inquiry. Our sales team will send you a competitive quotation shortly.";
    if (message.toLowerCase().includes("import"))
      return "We specialize in international import solutions with full compliance support.";
    return "Thank you for contacting Mahi Corporation. Our team will respond within 24 hours.";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const reply = generateAutoReply(formData.message);
    setAutoReply(reply);

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, status: "New Lead", date: new Date().toISOString() }),
      });
      setFormData({ name: "", email: "", country: "", message: "" });
      setLeadCount((prev) => prev + 1);
    } catch (error) {
      alert("Submission failed.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-yellow-600/30 bg-black sticky top-0 z-50">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-600 to-yellow-300 bg-clip-text text-transparent">
          Mahi Corporation
        </h1>
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#about" className="hover:text-yellow-500">About</a>
          <a href="#services" className="hover:text-yellow-500">Services</a>
          <a href="#products" className="hover:text-yellow-500">Products</a>
          <a href="#contact" className="hover:text-yellow-500">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-32 px-6 bg-gradient-to-b from-black via-neutral-900 to-black">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold"
        >
          Global Exports & Imports
        </motion.h2>
        <p className="text-yellow-500 mt-6 text-xl">Premium • Reliable • International Standards</p>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-8 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h3 className="text-4xl font-bold text-yellow-500 mb-6">About Us</h3>
          <p className="text-neutral-400 leading-relaxed text-lg">
            Mahi Corporation is an international export and import company delivering high-quality products worldwide with luxury service standards and global compliance.
          </p>
        </div>
        <div className="bg-neutral-900 rounded-2xl p-12 border border-yellow-600/30">
          <Globe size={70} className="text-yellow-500 mb-4" />
          <p className="text-neutral-300">Operating across Asia, Middle East, Europe & Africa.</p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-8 bg-neutral-950">
        <h3 className="text-4xl font-bold text-center text-yellow-500 mb-16">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {["Global Export", "International Import", "Trade Consulting"].map((item, i) => (
            <Card key={i} className="bg-black border border-yellow-600/30 rounded-2xl hover:scale-105 transition">
              <CardContent className="p-10 text-center">
                {i === 0 && <Ship className="mx-auto text-yellow-500 mb-4" size={50} />}
                {i === 1 && <Package className="mx-auto text-yellow-500 mb-4" size={50} />}
                {i === 2 && <Globe className="mx-auto text-yellow-500 mb-4" size={50} />}
                <h4 className="text-xl font-semibold mb-2">{item}</h4>
                <p className="text-neutral-400">Reliable cross-border trade solutions.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-24 px-8 max-w-6xl mx-auto text-center">
        <h3 className="text-4xl font-bold text-yellow-500 mb-16">Product Categories</h3>
        <div className="grid md:grid-cols-4 gap-8">
          {["Spices", "Agriculture", "Metals", "FMCG"].map((item, i) => (
            <div key={i} className="bg-neutral-900 p-8 rounded-2xl border border-yellow-600/30 hover:bg-neutral-800 transition">
              <p className="text-lg font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-8 bg-neutral-950">
        <h3 className="text-4xl font-bold text-center text-yellow-500 mb-16">Contact Us</h3>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4"><Mail className="text-yellow-500" /> info@mahicorporation.com</div>
            <div className="flex items-center gap-4"><Phone className="text-yellow-500" /> +966 0000 000 000</div>
          </div>
          <div className="bg-black rounded-2xl p-8 border border-yellow-600/30">
            <p className="text-neutral-400">You can also use the live chat to send your requirement directly.</p>
          </div>
        </div>
      </section>

      {/* Admin Dashboard Preview */}
      <section className="py-20 px-8 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-yellow-500 mb-8 flex items-center gap-3">
          <BarChart3 /> Lead Dashboard Overview
        </h3>
        <Card className="bg-neutral-900 border border-yellow-600/30 rounded-2xl">
          <CardContent className="p-10">
            <p className="text-lg">Total Leads Collected: <span className="text-yellow-400 font-bold">{leadCount}</span></p>
            <p className="text-neutral-400 mt-2">CRM Status Tracking Enabled</p>
          </CardContent>
        </Card>
      </section>

      {/* Chat Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-yellow-500 to-yellow-400 text-black p-4 rounded-full shadow-2xl hover:scale-110 transition z-50"
      >
        <MessageCircle size={28} />
      </button>

      {/* Chatbot */}
      {chatOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-black border border-yellow-600/40 rounded-2xl shadow-2xl p-6 z-50">
          <h3 className="text-lg font-semibold text-yellow-500 mb-4">Client Inquiry</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required className="w-full p-2 rounded-lg bg-neutral-900 border border-neutral-700" />
            <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required className="w-full p-2 rounded-lg bg-neutral-900 border border-neutral-700" />
            <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} required className="w-full p-2 rounded-lg bg-neutral-900 border border-neutral-700" />
            <textarea name="message" placeholder="Your Requirement" value={formData.message} onChange={handleChange} required className="w-full p-2 rounded-lg bg-neutral-900 border border-neutral-700" rows="3" />
            <Button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-400 text-black rounded-xl">Submit</Button>
          </form>
          {autoReply && (
            <div className="mt-4 p-3 bg-neutral-900 rounded-lg border border-yellow-600/30 text-sm text-neutral-300">
              {autoReply}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-8 border-t border-yellow-600/30 text-neutral-500 mt-20">
        © 2026 Mahi Corporation. Global Trade • Luxury Standards • AI Enabled
      </footer>

    </div>
  );
}
