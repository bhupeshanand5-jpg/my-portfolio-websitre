import { X, Download, Printer } from "lucide-react";
import { Button } from "./Button";

export const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-2xl shadow-2xl border border-primary/20 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-surface">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold">Bhupesh Kumar - Resume</h2>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={handlePrint} className="gap-2">
                <Printer className="w-4 h-4" /> Print / Save PDF
              </Button>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-primary/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Resume Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-white text-slate-900 printable-area">
          <header className="border-b-2 border-primary pb-6 mb-8">
            <h1 className="text-4xl font-black uppercase tracking-tight text-primary">Bhupesh Kumar</h1>
            <p className="text-xl font-semibold text-slate-600 mt-1">Full Stack Developer</p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <span className="font-bold">Email:</span> bhupeshanand5@gmail.com
              </span>
              <span className="flex items-center gap-1">
                <span className="font-bold">Phone:</span> +91-8287233642
              </span>
              <span className="flex items-center gap-1">
                <span className="font-bold">LinkedIn:</span> bhupesh-anand-4a7386252
              </span>
              <span className="flex items-center gap-1">
                <span className="font-bold">GitHub:</span> bhupeshanand5-jpg
              </span>
            </div>
          </header>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              {/* Objective */}
              <section>
                <h3 className="text-lg font-bold uppercase tracking-wider text-primary border-b border-slate-200 mb-3">Career Objective</h3>
                <p className="text-slate-700 leading-relaxed">
                  Driven FULL STACK DEVELOPER. A passionate and detail-oriented Software Developer with strong knowledge of programming languages like Java, JavaScript, and web technologies. Skilled in designing, developing, and maintaining efficient and scalable applications. Good understanding of data structures, algorithms, and problem-solving techniques.
                </p>
              </section>

              {/* Education */}
              <section>
                <h3 className="text-lg font-bold uppercase tracking-wider text-primary border-b border-slate-200 mb-3">Education</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-800">B.Tech in Computer Science & Engineering</h4>
                      <span className="text-sm font-bold text-slate-500">2022 – 2026</span>
                    </div>
                    <p className="text-slate-600 text-sm">Accurate Institute of Management and Technology, Greater Noida, India</p>
                    <p className="text-slate-700 font-medium mt-1">CGPA: 6.0</p>
                  </div>
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-800">Higher Secondary Education</h4>
                      <span className="text-sm font-bold text-slate-500">2020 – 2022</span>
                    </div>
                    <p className="text-slate-600 text-sm">HBSE, HARYANA</p>
                  </div>
                </div>
              </section>

              {/* Projects */}
              <section>
                <h3 className="text-lg font-bold uppercase tracking-wider text-primary border-b border-slate-200 mb-3">Projects</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-slate-800">GreenGrocery: Full-Stack E-Commerce Platform</h4>
                    <ul className="list-disc list-inside text-sm text-slate-700 space-y-1 mt-2">
                      <li>Built a fully functional grocery e-commerce web app with product listings, category filters, shopping cart, and checkout flow.</li>
                      <li>Designed a clean, mobile-responsive UI with intuitive navigation; focused on accessibility and cross-browser compatibility.</li>
                      <li>Implemented dynamic cart state management using vanilla JavaScript with real-time quantity updates and order summary.</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Nova UI: Premium CSS Design System</h4>
                    <ul className="list-disc list-inside text-sm text-slate-700 space-y-1 mt-2">
                      <li>Designed and developed a comprehensive CSS component library featuring buttons, cards, modals, navbars, and utility classes.</li>
                      <li>Implemented a consistent design token system with custom CSS variables for theming, spacing, and typography.</li>
                      <li>Documented 20+ reusable components with live demos; library is publicly accessible and open-source.</li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-8">
              {/* Technical Skills */}
              <section>
                <h3 className="text-lg font-bold uppercase tracking-wider text-primary border-b border-slate-200 mb-3">Technical Skills</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Frontend</h4>
                    <p className="text-sm text-slate-700">HTML5, CSS3, JavaScript (ES6+), Responsive Design</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Backend</h4>
                    <p className="text-sm text-slate-700">Advanced Java, Django</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Frameworks</h4>
                    <p className="text-sm text-slate-700">React.js, Node.js</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Database</h4>
                    <p className="text-sm text-slate-700">MySQL, SQL</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Tools</h4>
                    <p className="text-sm text-slate-700">Git, GitHub, VS Code, Chrome DevTools, Eclipse</p>
                  </div>
                </div>
              </section>

              {/* Certifications */}
              <section>
                <h3 className="text-lg font-bold uppercase tracking-wider text-primary border-b border-slate-200 mb-3">Certifications</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-bold text-slate-800">Web Development — Complete</p>
                    <p className="text-xs text-slate-500">2025 | incaapp</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Advanced Java (Hibernate & SpringBoot)</p>
                    <p className="text-xs text-slate-500">2025 | incapp</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * {
            visibility: hidden;
          }
          .printable-area, .printable-area * {
            visibility: visible;
          }
          .printable-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}} />
    </div>
  );
};
