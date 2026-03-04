import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  ArrowRight, 
  Globe, 
  Users, 
  AlertTriangle, 
  MapPin, 
  Shield, 
  ExternalLink,
  Menu,
  X,
  ChevronDown,
  Activity,
  Heart,
  Compass
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Mock Data ---
const migrationData = [
  { year: '2018', count: 4500 },
  { year: '2019', count: 5200 },
  { year: '2020', count: 3800 },
  { year: '2021', count: 6100 },
  { year: '2022', count: 7400 },
  { year: '2023', count: 8900 },
];

const stories = [
  {
    id: 1,
    title: "The Desert's Silence",
    excerpt: "A journey through the Sonoran desert where the only sound is the wind and the weight of hope.",
    image: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800",
    category: "Exploratory"
  },
  {
    id: 2,
    title: "Urban Shadows",
    excerpt: "Life in the transit cities, where thousands wait for a chance that might never come.",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800",
    category: "Research"
  },
  {
    id: 3,
    title: "The River's Edge",
    excerpt: "Crossing the Rio Grande is more than a physical act; it's a crossing of destinies.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800",
    category: "Prototyping"
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 100], ['rgba(5, 5, 5, 0)', 'rgba(5, 5, 5, 0.9)']);

  const navLinks = [
    { name: 'Introduction', href: '#intro' },
    { name: 'Research', href: '#research' },
    { name: 'Exploratory', href: '#exploratory' },
    { name: 'Problem', href: '#problem' },
    { name: 'Prototyping', href: '#prototyping' },
    { name: 'Stories', href: '#stories' },
  ];

  return (
    <motion.nav 
      style={{ backgroundColor }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-2">
          <Compass className="w-6 h-6 text-[#ff4e00]" />
          <span className="uppercase">Borders Between</span>
        </a>
        
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="text-white" /> : <Menu className="text-white" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#050505] border-b border-white/5 px-6 py-8 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000"
          alt="Mountain landscape"
          className="w-full h-full object-cover opacity-40 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-[#050505]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="mono text-[#ff4e00] text-sm uppercase tracking-[0.3em] mb-6 block">
            A Documentary Project
          </span>
          <h1 className="serif text-6xl md:text-9xl font-bold leading-tight mb-8 tracking-tighter">
            Do You Dare <br />
            <span className="italic text-white/80">to Cross?</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Immigration can represent hope and opportunity, but it can also carry life-threatening risks. 
            Explore the realities of those who risk everything for a better future.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a 
              href="#intro"
              className="bg-white text-black px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#ff4e00] hover:text-white transition-all group"
            >
              Begin Exploration
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#research"
              className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all text-white"
            >
              View Research
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <section id="research" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="mono text-[#ff4e00] text-xs uppercase tracking-widest mb-4 block">Section 01 // Global Impact</span>
            <h2 className="serif text-4xl md:text-5xl font-bold mb-8">The Rising Tide of Migration</h2>
            <p className="text-white/60 mb-8 leading-relaxed">
              Irregular migration is not driven by a single cause but by a complex mix of social, economic, and political pressures. 
              Our research tracks the increasing number of individuals attempting these dangerous crossings annually.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <div className="text-4xl font-bold mb-2">8.9K+</div>
                <div className="text-xs uppercase tracking-widest text-white/40">Annual Crossings Tracked</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">45%</div>
                <div className="text-xs uppercase tracking-widest text-white/40">Increase since 2020</div>
              </div>
            </div>
          </div>

          <div className="h-[400px] bg-white/5 rounded-2xl p-8 border border-white/10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={migrationData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff4e00" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ff4e00" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis 
                  dataKey="year" 
                  stroke="#666" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#666" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#ff4e00' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#ff4e00" 
                  fillOpacity={1} 
                  fill="url(#colorCount)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

const StoryGrid = () => {
  return (
    <section id="stories" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div className="max-w-2xl">
            <span className="mono text-[#ff4e00] text-xs uppercase tracking-widest mb-4 block">Section 02 // Human Stories</span>
            <h2 className="serif text-4xl md:text-5xl font-bold">Voices of Resilience</h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest text-white/60 hover:text-white transition-colors">
            View All Stories <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div 
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-black/80 backdrop-blur-md text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-white/10">
                    {story.category}
                  </span>
                </div>
              </div>
              <h3 className="serif text-2xl font-bold mb-3 group-hover:text-[#ff4e00] transition-colors">{story.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                {story.excerpt}
              </p>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Read Story <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureSection = ({ 
  id, 
  title, 
  subtitle, 
  content, 
  image, 
  reversed = false,
  icon: Icon
}: { 
  id: string, 
  title: string, 
  subtitle: string, 
  content: string[], 
  image: string, 
  reversed?: boolean,
  icon: any
}) => {
  return (
    <section id={id} className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className={cn(
          "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
          reversed && "lg:flex-row-reverse"
        )}>
          <div className={cn(reversed && "lg:order-2")}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#ff4e00]/10 flex items-center justify-center text-[#ff4e00]">
                <Icon className="w-6 h-6" />
              </div>
              <span className="mono text-xs uppercase tracking-widest text-white/40">{subtitle}</span>
            </div>
            <h2 className="serif text-4xl md:text-5xl font-bold mb-8">{title}</h2>
            <div className="space-y-6">
              {content.map((p, i) => (
                <p key={i} className="text-white/60 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <button className="mt-10 flex items-center gap-3 text-sm uppercase tracking-widest font-bold border-b border-[#ff4e00] pb-2 hover:gap-5 transition-all">
              Learn More <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className={cn(
            "relative aspect-square rounded-2xl overflow-hidden",
            reversed && "lg:order-1"
          )}>
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-24 px-6 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2 mb-6">
              <Compass className="w-8 h-8 text-[#ff4e00]" />
              <span className="uppercase">Borders Between</span>
            </a>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8">
              A documentary exploration into the complexities of human migration, 
              the risks of the journey, and the resilience of the human spirit.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#ff4e00] transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#ff4e00] transition-colors">
                <Users className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="mono text-xs uppercase tracking-widest text-white/40 mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="#intro" className="text-sm hover:text-[#ff4e00] transition-colors">Introduction</a></li>
              <li><a href="#research" className="text-sm hover:text-[#ff4e00] transition-colors">Research</a></li>
              <li><a href="#exploratory" className="text-sm hover:text-[#ff4e00] transition-colors">Exploratory</a></li>
              <li><a href="#problem" className="text-sm hover:text-[#ff4e00] transition-colors">Problem Identification</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mono text-xs uppercase tracking-widest text-white/40 mb-6">Resources</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm hover:text-[#ff4e00] transition-colors flex items-center gap-2">Sources <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="#" className="text-sm hover:text-[#ff4e00] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm hover:text-[#ff4e00] transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs text-white/30 uppercase tracking-widest">
            © {new Date().getFullYear()} Borders Between Project. All rights reserved.
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-white/40">
            <span>Designed for Impact</span>
            <span>Humanity First</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-[#ff4e00] selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        
        <section id="intro" className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="serif text-4xl md:text-6xl font-bold mb-12 leading-tight">
                "Immigration can represent hope and opportunity, but it can also carry life-threatening risks."
              </h2>
              <div className="w-24 h-1 bg-[#ff4e00] mx-auto mb-12" />
              <p className="text-xl text-white/60 leading-relaxed font-light">
                Many people who attempt to cross borders illegally face extreme conditions, including dangerous terrain, dehydration, exploitation, and violence. 
                Poverty, instability, and limited access to resources often push individuals to take these risks in search of safety and a better future.
              </p>
            </motion.div>
          </div>
        </section>

        <StatsSection />

        <FeatureSection 
          id="exploratory"
          title="Exploratory Phase"
          subtitle="Section 03 // Field Work"
          icon={Activity}
          content={[
            "Our exploratory phase involved direct engagement with transit communities and border regions to understand the lived experience of migration.",
            "We documented the physical and psychological toll of the journey, identifying the critical points where support systems are most needed but least available."
          ]}
          image="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200"
        />

        <FeatureSection 
          id="problem"
          title="Problem Identification"
          subtitle="Section 04 // Analysis"
          icon={AlertTriangle}
          reversed
          content={[
            "Understanding these realities is essential to creating more humane and effective solutions that protect human dignity while addressing the root causes of migration.",
            "We identified key systemic failures: lack of safe passage, exploitation by criminal networks, and the dehumanization of individuals in legal processes."
          ]}
          image="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1200"
        />

        <StoryGrid />

        <FeatureSection 
          id="prototyping"
          title="Prototyping Solutions"
          subtitle="Section 05 // Innovation"
          icon={Shield}
          content={[
            "For those who survive the journey, the challenges continue through legal uncertainty, family separation, and barriers to work and healthcare.",
            "Our prototyping phase focuses on digital tools for safety, community-led support networks, and policy frameworks that prioritize human rights over border enforcement."
          ]}
          image="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200"
        />

        <section className="py-32 px-6 bg-[#ff4e00]">
          <div className="max-w-4xl mx-auto text-center text-black">
            <h2 className="serif text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
              Ready to help change the narrative?
            </h2>
            <p className="text-xl mb-12 font-medium opacity-80">
              Join our research network or contribute to the documentary project.
            </p>
            <button className="bg-black text-white px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform">
              Get Involved
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
