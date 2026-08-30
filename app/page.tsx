import Image from "next/image";
import { Phone, Mail, MapPin, MessageSquare, ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";
import { projectsData } from "./data/projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090d16] text-slate-100 p-4 md:p-10 relative overflow-hidden">
      
      {/* Dynamic Background Glow Blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto glass-card rounded-3xl p-6 md:p-12 shadow-2xl relative z-10">
        
        {/* Navigation Bar */}
        <nav className="flex items-center justify-between pb-6 mb-8 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Aaditya
            </span>
            <span className="bg-purple-500/10 text-purple-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-purple-500/20">
              ASR
            </span>
          </div>
          <div className="hidden md:flex gap-8 font-medium text-sm text-slate-400">
            <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
            <a href="#projects" className="hover:text-purple-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
          </div>
        </nav>

        {/* Hero Section */}
        <div id="home" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center my-6">
          
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-purple-300 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available for Freelance & IT Operations</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
              Aaditya <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                Singh Rajput.
              </span>
            </h1>

            <p className="text-slate-300 font-medium text-lg leading-relaxed">
              CSE Student <span className="text-purple-400">•</span> Web Developer <span className="text-purple-400">•</span> UI/UX Designer <span className="text-purple-400">•</span> Founder of Machi Wear
            </p>

            <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
              Passionate about building digital products and user-centric experiences. 
              Currently B.E. CSE student (3rd Year) & IT Officer at EuroKids Pre-School Birgunj.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#projects" 
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold px-7 py-3 rounded-xl shadow-lg shadow-purple-900/40 transition-all flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a 
                href="mailto:aadityasingh122asr@gmail.com?subject=Portfolio%20Inquiry" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-semibold px-6 py-3 rounded-xl border border-slate-700 transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Email Me</span>
              </a>

              <a 
                href="https://wa.me/9779829193110" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 font-semibold px-6 py-3 rounded-xl border border-emerald-500/30 transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Glowing Avatar */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 blur-lg opacity-60"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-slate-700 shadow-2xl bg-slate-900">
                <Image 
                  src="/aditya.jpg" 
                  alt="Aaditya Singh Rajput"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Projects Section */}
        <div id="projects" className="mt-20 pt-10 border-t border-slate-800">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Featured Projects</h2>
            <p className="text-slate-400 text-sm mt-1">Some of my startup, design, and software systems.</p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <div 
                key={project.id} 
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 glass-card-hover flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full inline-block mb-4">
                    {project.category}
                  </span>
                  <h3 className="font-bold text-xl text-white mb-2">{project.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700/50">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* External Links */}
                  <div className="flex gap-4 text-sm font-semibold pt-2 border-t border-slate-800/60">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1">
                        <span>Live Preview</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                        <span>GitHub Code</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modern Contact Footer */}
        <footer id="contact" className="mt-20 pt-10 border-t border-slate-800">
          <div className="bg-slate-900/80 rounded-2xl p-6 md:p-8 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6">Get In Touch</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              
              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Phone / WhatsApp</p>
                  <a href="https://wa.me/9779829193110" target="_blank" rel="noopener noreferrer" className="text-slate-200 font-semibold hover:text-purple-400 transition-colors">
                    +977-9829193110
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Email Address</p>
                  <a href="mailto:aadityasingh122asr@gmail.com" className="text-slate-200 font-semibold hover:text-purple-400 transition-colors break-all">
                    aadityasingh122asr@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Location</p>
                  <p className="text-slate-200 font-semibold">Birgunj, Nepal</p>
                </div>
              </div>

            </div>
          </div>
          <p className="text-center text-xs text-slate-400 mt-8">
            © {new Date().getFullYear()} Aaditya Singh Rajput.
          </p>
        </footer>

      </div>
    </main>
  );
}