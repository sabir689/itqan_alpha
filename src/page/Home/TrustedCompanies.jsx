
import { Briefcase, Building2, Code2, Cpu, Database, Globe, Network, ShieldCheck } from 'lucide-react';

const companies = [
  { name: 'Vertex Solutions', icon: Briefcase },
  { name: 'Apex Digital', icon: Building2 },
  { name: 'Cloud Nine Synergies', icon: Network },
  { name: 'Blaven Dynamics', icon: Cpu },
  { name: 'Visiewly UI', icon: Database },
  { name: 'Visionary UI', icon: Code2 },
  { name: 'Orion Labs', icon: Globe },
  { name: 'Galestic Code', icon: ShieldCheck },
];

const TrustedCompanies = () => {
  return (
    <section className="bg-[#050505] py-12 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <p className="text-center text-teal-400 font-mono text-xs tracking-widest uppercase mb-8">
          Trusted by Ambitious Businesses
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60">
          {companies.map((company, index) => (
            <div 
              key={index} 
              className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors cursor-default"
            >
              <company.icon size={20} />
              <span className="font-semibold text-sm tracking-tight">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;