import { useState } from "react";
import { useTranslate, useEnhance } from "@/hooks/use-ai";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Sparkles, Languages, Smartphone, FileCode, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent -z-10" />
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[80px] -z-10" />

      {/* Navigation */}
      <nav className="border-b border-border/40 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">AI Keyboard API</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="hidden sm:flex" onClick={() => document.getElementById('docs')?.scrollIntoView({ behavior: 'smooth'})}>
              Documentation
            </Button>
            <Button variant="default" className="shadow-lg shadow-primary/20" onClick={() => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth'})}>
              Try Demo
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-24">
        
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span>API is Live & Ready</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
          >
            Supercharge your input with <span className="text-gradient">Intelligent AI</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
          >
            A powerful backend service designed for custom Android keyboards. 
            Translate text instantly and enhance communication with AI-powered tone adjustment.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4"
          >
            <Button size="lg" variant="gradient" className="w-full sm:w-auto text-lg px-8 h-14" onClick={() => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth'})}>
              <Sparkles className="w-5 h-5 mr-2" />
              Live Playground
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 bg-white/50" onClick={() => document.getElementById('files')?.scrollIntoView({ behavior: 'smooth'})}>
              <Smartphone className="w-5 h-5 mr-2" />
              View Mobile Code
            </Button>
          </motion.div>
        </section>

        {/* Playground Section */}
        <section id="playground" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold tracking-tight">API Playground</h2>
              <p className="text-muted-foreground">Test the backend endpoints directly from your browser.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <TranslationCard />
            <EnhancementCard />
          </div>
        </section>

        {/* Mobile Files Section */}
        <section id="files" className="scroll-mt-24">
          <Card className="border-primary/10 bg-gradient-to-br from-white to-slate-50 overflow-hidden">
            <CardHeader className="border-b border-border/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <FileCode className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Mobile App Integration</CardTitle>
                  <CardDescription>Generated Android source files ready for implementation</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border/50">
                <div className="p-6 space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center text-slate-800">
                      <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" />
                      Generated Files (in /mobile)
                    </h4>
                    <ul className="space-y-3">
                      <FileItem name="AndroidManifest.xml" desc="Service registration & permissions" type="xml" />
                      <FileItem name="CustomInputMethodService.java" desc="Native keyboard logic & ReactRootView" type="java" />
                      <FileItem name="App.js" desc="React Native keyboard UI components" type="react" />
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-800 leading-relaxed">
                    <strong>Developer Note:</strong> These files are generated in the <code>mobile/</code> directory of your project root. Copy them to your Android project structure to build the keyboard.
                  </div>
                </div>
                
                <div className="p-6 bg-slate-900 text-slate-200 font-mono text-sm overflow-x-auto">
                  <div className="flex items-center space-x-2 text-slate-500 mb-4 pb-2 border-b border-slate-800">
                    <div className="w-3 h-3 rounded-full bg-red-500/20" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20" />
                    <span className="ml-2 text-xs">structure-preview</span>
                  </div>
                  <pre className="text-xs md:text-sm leading-relaxed text-blue-300">
{`project-root/
├── mobile/
│   ├── AndroidManifest.xml
│   ├── CustomInputMethodService.java
│   └── App.js
├── client/   (Frontend)
└── server/   (Backend API)`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 AI Keyboard API Project. Built with React, Tailwind, and Node.js.</p>
        </div>
      </footer>
    </div>
  );
}

function TranslationCard() {
  const [text, setText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("Spanish");
  const translate = useTranslate();
  const [result, setResult] = useState<string | null>(null);

  const handleTranslate = () => {
    if (!text) return;
    translate.mutate(
      { text, targetLanguage },
      {
        onSuccess: (data) => setResult(data.result),
      }
    );
  };

  return (
    <Card className="h-full flex flex-col border-primary/10">
      <CardHeader>
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
            <Languages className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">Translation API</CardTitle>
        </div>
        <CardDescription>
          POST /api/translate
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 flex-grow">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Source Text</label>
          <Textarea 
            placeholder="Enter text to translate..." 
            className="min-h-[100px] resize-none"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Target Language</label>
          <Select value={targetLanguage} onValueChange={setTargetLanguage}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Spanish">Spanish</SelectItem>
              <SelectItem value="French">French</SelectItem>
              <SelectItem value="German">German</SelectItem>
              <SelectItem value="Japanese">Japanese</SelectItem>
              <SelectItem value="Chinese">Chinese</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {result && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-slate-100 rounded-lg p-4 mt-4 border border-slate-200"
          >
            <p className="text-xs font-mono text-slate-500 mb-1">Response Result:</p>
            <p className="text-slate-800 font-medium">{result}</p>
          </motion.div>
        )}
      </CardContent>
      <div className="p-6 pt-0 mt-auto">
        <Button 
          className="w-full" 
          onClick={handleTranslate} 
          disabled={translate.isPending || !text}
        >
          {translate.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Translating...
            </>
          ) : (
            <>
              Translate Text <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}

function EnhancementCard() {
  const [text, setText] = useState("");
  const [tone, setTone] = useState<"professional" | "friendly" | "concise">("professional");
  const enhance = useEnhance();
  const [result, setResult] = useState<string | null>(null);

  const handleEnhance = () => {
    if (!text) return;
    enhance.mutate(
      { text, tone },
      {
        onSuccess: (data) => setResult(data.result),
      }
    );
  };

  return (
    <Card className="h-full flex flex-col border-accent/10">
      <CardHeader>
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
            <Sparkles className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">AI Enhancement API</CardTitle>
        </div>
        <CardDescription>
          POST /api/enhance
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 flex-grow">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Draft Text</label>
          <Textarea 
            placeholder="Enter draft text to improve..." 
            className="min-h-[100px] resize-none"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Desired Tone</label>
          <Select value={tone} onValueChange={(v: any) => setTone(v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="friendly">Friendly</SelectItem>
              <SelectItem value="concise">Concise</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {result && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-purple-50 rounded-lg p-4 mt-4 border border-purple-100"
          >
            <p className="text-xs font-mono text-purple-500 mb-1">Response Result:</p>
            <p className="text-slate-800 font-medium">{result}</p>
          </motion.div>
        )}
      </CardContent>
      <div className="p-6 pt-0 mt-auto">
        <Button 
          className="w-full bg-accent hover:bg-accent/90 shadow-accent/25" 
          onClick={handleEnhance}
          disabled={enhance.isPending || !text}
        >
          {enhance.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Enhancing...
            </>
          ) : (
            <>
              Enhance Text <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}

function FileItem({ name, desc, type }: { name: string, desc: string, type: 'xml' | 'java' | 'react' }) {
  const colors = {
    xml: 'bg-orange-100 text-orange-700 border-orange-200',
    java: 'bg-red-100 text-red-700 border-red-200',
    react: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  };
  
  const labels = {
    xml: 'XML',
    java: 'JAVA',
    react: 'JS',
  };

  return (
    <li className="flex items-start p-3 rounded-lg border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className={`mt-0.5 w-10 h-10 rounded flex items-center justify-center font-mono text-[10px] font-bold border ${colors[type]}`}>
        {labels[type]}
      </div>
      <div className="ml-3">
        <p className="text-sm font-medium text-slate-900">{name}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </li>
  );
}
