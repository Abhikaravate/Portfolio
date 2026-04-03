import { Mail } from "lucide-react";
import { Link } from "react-scroll";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link
              to="hero"
              spy={true}
              smooth={true}
              offset={-70}
              className="text-2xl font-bold cursor-pointer flex items-center gap-2 mb-4"
            >
              <span className="text-white">Dev</span>
              <span className="text-brand-500">Duo</span>
            </Link>
            <p className="text-slate-400 mb-6 max-w-sm">
              We build fast, modern, and scalable web applications helping startups and businesses grow with powerful digital solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 transition-colors">
                <GithubIcon size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 transition-colors">
                <LinkedinIcon size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 transition-colors">
                <TwitterIcon size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects'].map(item => (
                <li key={item}>
                  <Link
                    to={item.toLowerCase()}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    className="text-slate-400 hover:text-brand-400 cursor-pointer transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-slate-400">Web Development</li>
              <li className="text-slate-400">Full Stack Apps</li>
              <li className="text-slate-400">API Development</li>
              <li className="text-slate-400">UI/UX Design</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} DevDuo. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm mt-4 md:mt-0 text-slate-500">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
