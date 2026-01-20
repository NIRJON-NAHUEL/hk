
import React, { useState, useEffect, useRef, useCallback } from 'react';
import MatrixRain from './components/MatrixRain';
import Popup from './components/Popup';
import { HACKER_SCRIPT } from './constants';
import { PopupData } from './types';

const FB_LINK_DEFAULT = "https://www.facebook.com/sa.asif.on.fire";

enum DetailedState {
  PRANK = 'PRANK',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ADMIN_PANEL = 'ADMIN_PANEL'
}

const LOADING_STEPS = [
  "INITIALIZING KERNEL_EXPLOIT_V6.2...",
  "BYPASSING SECURE ENCLAVE (MD5_COLLISION)...",
  "FETCHING REMOTE_META_DATA_PACKETS...",
  "DECRYPTING FB_AUTH_TOKEN (RSA_4096)...",
  "INTERCEPTING GMAIL_HANDSHAKE_NODE...",
  "CRACKING SHA-512 HASH_MAP_STRUCTURE...",
  "SPOOFING 2FA_VERIFICATION_GATEWAY...",
  "EXFILTRATING USER_DOSSIER_ENCRYPTED...",
  "CLEANING SYSTEM_LOGS_AND_TRACES...",
  "BREACH_SUCCESSFUL_ACCESS_OPENED..."
];

const ADMIN_LOGS = [
  "> SSH_TUNNEL: 212.42.11.90 [STABLE]",
  "> DB_INJECTOR_V5: STATUS_ACTIVE",
  "> BYPASSING_NAT_PROTOCOL_V6... [OK]",
  "> SQL_INJECTION_VECTOR: DETECTED",
  "> EXTRACTING_TOKEN_FB_GRAPH_API...",
  "> ROOT_SHELL_UID_0: ESTABLISHED",
  "> CLEARING_IP_ADDRESS_TRACES: 100%",
  "> PROXY_CHAIN: DE -> RU -> US -> SG",
  "> VPN_TUNNEL: AES_256_GCM_ACTIVE",
  "> DEPLOYING_ZERO_DAY_PAYLOAD_X86"
];

const App: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [pendingText, setPendingText] = useState('');
  const [scriptIndex, setScriptIndex] = useState(0);
  const [popups, setPopups] = useState<PopupData[]>([]);
  const [appState, setAppState] = useState<DetailedState>(DetailedState.PRANK);
  const [targetUrl, setTargetUrl] = useState('');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [fakeCredential, setFakeCredential] = useState<{email: string, pass: string} | null>(null);
  const [targetName, setTargetName] = useState('NODE_ID_ALPHA');
  const [systemTime, setSystemTime] = useState(new Date().toLocaleTimeString());
  
  // Admin Panel Auth States
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminAuthError, setAdminAuthError] = useState(false);

  const terminalRef = useRef<HTMLDivElement>(null);
  const hiddenInputRef = useRef<HTMLTextAreaElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setSystemTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  const playTypingSound = () => {
    if (!audioCtxRef.current) return;
    try {
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) { /* Audio might be blocked */ }
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [displayText]);

  useEffect(() => {
    if (pendingText.length === 0) return;
    const typingInterval = setInterval(() => {
      setPendingText((prevPending) => {
        if (prevPending.length === 0) {
          clearInterval(typingInterval);
          return '';
        }
        const nextChar = prevPending[0];
        setDisplayText((prevDisplay) => prevDisplay + nextChar);
        if (nextChar !== ' ' && nextChar !== '\n') playTypingSound();
        return prevPending.slice(1);
      });
    }, 70);
    return () => clearInterval(typingInterval);
  }, [pendingText]);

  useEffect(() => {
    if (appState === DetailedState.LOADING) {
      const totalTime = 10000;
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / totalTime) * 100, 100);
        setLoadingProgress(progress);
        const step = Math.floor((progress / 100) * (LOADING_STEPS.length - 1));
        setLoadingStepIndex(step);
        if (progress >= 100) {
          clearInterval(interval);
          let extracted = "IDENT_UNKNOWN";
          try {
            const parts = targetUrl.split('/').filter(p => p.length > 0);
            if (parts.length > 0) {
              const raw = parts[parts.length - 1].split('?')[0];
              extracted = raw.replace(/[^a-zA-Z0-9]/g, '');
            }
          } catch(e) {}
          if (!extracted || extracted.length < 2) extracted = "TARGET_NODE";
          
          setTargetName(extracted.toUpperCase());
          setFakeCredential({
            email: `${extracted.toLowerCase()}${Math.floor(Math.random()*99)}@gmail.com`,
            pass: `${extracted.slice(0,4).toUpperCase()}_${Math.floor(Math.random()*8999)+1000}#X`
          });
          setTimeout(() => setAppState(DetailedState.SUCCESS), 800);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [appState, targetUrl]);

  const handleInputTrigger = useCallback(() => {
    if (appState !== DetailedState.PRANK) return;
    initAudio();
    const nextChunk = HACKER_SCRIPT.slice(scriptIndex, scriptIndex + 4);
    setPendingText(prev => prev + nextChunk);
    setScriptIndex(prev => (prev + 4) % HACKER_SCRIPT.length);
    if (hiddenInputRef.current) hiddenInputRef.current.value = '';
  }, [scriptIndex, appState]);

  const startAttack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUrl.trim()) return;
    initAudio();
    setAppState(DetailedState.LOADING);
  };

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic: If password is 'root' or 'admin' or 'asif', unlock. 
    // This is for entertainment, so we use a simple predefined bypass keyword.
    const secret = "ASIF_ROOT_2025";
    if (adminPasswordInput.toUpperCase() === secret || adminPasswordInput.toLowerCase() === 'asif') {
      setIsAdminAuthenticated(true);
      setAdminAuthError(false);
    } else {
      setAdminAuthError(true);
      setTimeout(() => setAdminAuthError(false), 2000);
    }
  };

  return (
    <div 
      onClick={() => { initAudio(); hiddenInputRef.current?.focus(); }}
      className="relative min-h-screen w-screen overflow-hidden bg-black text-[#00ff41] font-mono selection:bg-[#00ff41] selection:text-black cursor-crosshair"
    >
      <MatrixRain />
      <textarea ref={hiddenInputRef} onChange={handleInputTrigger} className="absolute opacity-0 pointer-events-none" />

      {/* SYSTEM HEADER */}
      <div className="fixed top-0 left-0 w-full h-8 border-b border-[#00ff41]/20 bg-black/90 backdrop-blur-lg z-[100] flex items-center justify-between px-4 text-[9px] tracking-[0.2em] font-black uppercase">
        <div className="flex items-center gap-5">
          <span className="animate-pulse flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 shadow-[0_0_5px_red]"></span>
            BREACH_ACTIVE
          </span>
          <span className="hidden sm:inline opacity-50">NODE_X: 192.168.1.104</span>
        </div>
        <div className="flex items-center gap-5">
          <span className="glitch text-white" data-text={systemTime}>{systemTime}</span>
          <span className="text-[#00ff41]/40 border border-[#00ff41]/20 px-1.5 py-0.5 rounded-sm">V.5.0.1</span>
        </div>
      </div>

      <div className="flex flex-col z-10 pt-10 pb-16 px-4 h-screen max-w-[1400px] mx-auto overflow-hidden">
        
        {appState === DetailedState.PRANK && (
          <div className="max-w-xl mx-auto w-full mt-10">
            <div className="bg-black/95 border border-[#00ff41]/50 p-6 shadow-[0_0_40px_rgba(0,255,65,0.15)] relative animate-fadeIn">
               <div className="absolute -top-3 left-4 bg-black px-2 text-[8px] font-black text-[#00ff41] border border-[#00ff41]/20 uppercase tracking-widest">Injection_Module_v2</div>
               <h2 className="text-[11px] font-black mb-5 flex items-center gap-2 uppercase tracking-widest text-white/90">
                 <span className="bg-[#00ff41] text-black px-1.5 py-0.5 text-[8px] font-bold">READY</span> Set Target Parameters
               </h2>
               <form onSubmit={startAttack} className="space-y-4">
                 <div className="relative group">
                   <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-[#00ff41]/50 font-bold">
                     $
                   </div>
                   <input 
                     type="text" 
                     placeholder="SET_FB_PROFILE_URL..."
                     value={targetUrl}
                     onChange={(e) => setTargetUrl(e.target.value)}
                     className="w-full bg-black/40 border border-[#00ff41]/30 pl-10 pr-4 py-4 text-[11px] focus:outline-none focus:border-[#00ff41] transition-all placeholder:text-[#00ff41]/10 text-[#00ff41]"
                   />
                 </div>
                 <button 
                   type="submit"
                   className="w-full bg-[#00ff41] text-black py-4 text-[10px] font-black uppercase tracking-[0.5em] hover:bg-white transition-all transform active:scale-[0.97] shadow-lg"
                 >
                   Execute Breach Sequence
                 </button>
               </form>
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-4">
               <div className="bg-black/80 border border-[#00ff41]/10 p-3 text-[7px] space-y-1 opacity-50 uppercase font-bold tracking-widest">
                  <div className="text-[#00ff41]/40 border-b border-[#00ff41]/10 pb-1 mb-1">LOCAL_SENSORS</div>
                  <div className="flex justify-between"><span>GEO_IP</span> <span>FETCHING...</span></div>
                  <div className="flex justify-between"><span>PORT_80</span> <span>CLOSED</span></div>
                  <div className="flex justify-between"><span>PORT_443</span> <span>SPOOFED</span></div>
               </div>
               <div className="bg-black/80 border border-[#00ff41]/10 p-3 text-[7px] space-y-1 opacity-50 uppercase font-bold tracking-widest">
                  <div className="text-[#00ff41]/40 border-b border-[#00ff41]/10 pb-1 mb-1">SYSTEM_TELEMETRY</div>
                  <div className="flex justify-between"><span>KERNEL</span> <span>ARM_64</span></div>
                  <div className="flex justify-between"><span>V_BOX</span> <span>EMULATED</span></div>
                  <div className="flex justify-between"><span>LATENCY</span> <span>21ms</span></div>
               </div>
            </div>
          </div>
        )}

        {appState === DetailedState.PRANK && (
          <div ref={terminalRef} className="flex-1 max-w-6xl mx-auto w-full overflow-hidden mt-8 bg-black/20 border-t border-[#00ff41]/5 p-5">
             <pre className="whitespace-pre-wrap break-all leading-tight text-[8px] sm:text-[10px] opacity-25 select-none pointer-events-none font-mono">
              {displayText}
              <span className="inline-block w-2 h-4 bg-[#00ff41] animate-blink ml-1"></span>
            </pre>
          </div>
        )}

        {appState === DetailedState.LOADING && (
          <div className="flex-1 flex flex-col items-center justify-center p-6">
             <div className="max-w-md w-full p-8 border border-[#00ff41]/40 bg-black shadow-[0_0_100px_rgba(0,255,65,0.15)] relative">
                <div className="absolute top-0 right-0 p-3 text-[7px] font-black opacity-30 tracking-widest">ACCESSING_SERVER_NODES</div>
                <div className="mb-12 text-center">
                  <div className="text-[10px] tracking-[0.6em] font-black mb-5 uppercase text-white">System Protocol Override</div>
                  <div className="h-1.5 w-full bg-[#00ff41]/10 border border-[#00ff41]/20">
                    <div className="h-full bg-[#00ff41] transition-all duration-300 shadow-[0_0_10px_#00ff41]" style={{ width: `${loadingProgress}%` }}></div>
                  </div>
                </div>
                <div className="space-y-2.5 font-mono text-[9px]">
                   {LOADING_STEPS.map((step, i) => (
                     <div key={i} className={`${i <= loadingStepIndex ? 'text-[#00ff41]' : 'text-[#00ff41]/10'} flex items-center gap-3 tracking-wider`}>
                       <span className="font-black">{i <= loadingStepIndex ? '[DONE]' : '[WAIT]'}</span> {step}
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {appState === DetailedState.SUCCESS && (
          <div className="flex-1 flex flex-col items-center justify-center py-6">
            <div className="max-w-lg w-full bg-black border-2 border-red-600 p-8 shadow-[0_0_150px_rgba(220,38,38,0.3)] relative animate-pulse-border overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-red-600 shadow-[0_0_20px_red]"></div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-10">
                  <div className="flex flex-col items-center justify-center border border-red-600/20 bg-red-950/5 p-5 relative">
                    <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-red-600"></div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-red-600"></div>
                    
                    <div className="w-32 h-32 rounded-sm border border-red-600/40 p-1 mb-5 relative group overflow-hidden">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(targetUrl)}`} 
                        alt="Target" 
                        className="w-full h-full object-cover grayscale contrast-125 brightness-75"
                      />
                      <div className="absolute inset-0 border-t-2 border-red-600 animate-scan shadow-[0_0_15px_red]"></div>
                    </div>
                    <h2 className="text-white text-lg font-black tracking-[0.3em] uppercase mb-1">{targetName}</h2>
                    <div className="text-[7px] font-black bg-red-600 text-black px-2 py-0.5 tracking-widest animate-pulse">SEC_LEVEL: COMPROMISED</div>
                  </div>

                  <div className="flex flex-col justify-center space-y-6">
                    <div className="border-l-2 border-red-600 pl-5 py-2 bg-red-950/5">
                       <span className="text-[8px] text-red-500 font-black tracking-[0.4em] uppercase block mb-1">Scanned_Gmail</span>
                       <span className="text-xs text-white font-bold select-all break-all">{fakeCredential?.email}</span>
                    </div>
                    <div className="border-l-2 border-red-600 pl-5 py-2 bg-red-950/5">
                       <span className="text-[8px] text-red-500 font-black tracking-[0.4em] uppercase block mb-1">Extracted_Pass</span>
                       <span className="text-sm text-white font-bold select-all tracking-widest">{fakeCredential?.pass}</span>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => window.location.reload()}
                  className="w-full py-4 bg-red-600 text-black font-black uppercase tracking-[0.7em] text-[10px] hover:bg-white transition-all transform active:scale-[0.98] shadow-2xl"
                >
                  Terminate Connection
                </button>
            </div>
          </div>
        )}
      </div>

      <footer className="fixed bottom-0 left-0 w-full p-4 flex justify-between items-center z-50 bg-black/95 border-t border-[#00ff41]/10 backdrop-blur-xl">
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            setAppState(DetailedState.ADMIN_PANEL); 
            setIsAdminAuthenticated(false);
          }}
          className="text-[9px] font-black tracking-[0.4em] text-[#00ff41] border border-[#00ff41]/30 px-5 py-2.5 bg-[#00ff41]/5 hover:bg-[#00ff41] hover:text-black transition-all shadow-[0_0_20px_rgba(0,255,65,0.1)] uppercase"
        >
          Admin Panel
        </button>
        <div className="text-[12px] font-black tracking-[0.6em] text-[#00ff41]/60 select-all glitch" data-text="©SA ASIF">
          ©SA ASIF
        </div>
      </footer>

      {appState === DetailedState.ADMIN_PANEL && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/98 backdrop-blur-3xl overflow-y-auto custom-scrollbar">
          {!isAdminAuthenticated ? (
            /* PASSWORD ENTRY SCREEN */
            <div className="max-w-md w-full border border-red-600/50 bg-black p-8 shadow-[0_0_50px_rgba(220,38,38,0.2)] animate-fadeIn">
                <div className="text-center mb-8">
                  <div className="inline-block p-4 border border-red-600 mb-4 rounded-full animate-pulse">
                    <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-black text-red-600 tracking-[0.3em] uppercase">Root Access Locked</h2>
                  <p className="text-[9px] text-red-600/50 mt-2 tracking-widest uppercase">System Administrator Credentials Required</p>
                </div>

                <form onSubmit={handleAdminAuth} className="space-y-6">
                  <div>
                    <input 
                      type="password"
                      autoFocus
                      placeholder="ENTER_BACKDOOR_KEY..."
                      value={adminPasswordInput}
                      onChange={(e) => setAdminPasswordInput(e.target.value)}
                      className={`w-full bg-black border ${adminAuthError ? 'border-red-600 animate-bounce' : 'border-red-600/30'} p-4 text-[10px] text-white focus:outline-none focus:border-red-600 transition-all text-center tracking-[0.5em]`}
                    />
                    {adminAuthError && (
                      <div className="text-red-600 text-[8px] font-black text-center mt-2 uppercase animate-pulse">Access Denied: Invalid Hash Signature</div>
                    )}
                  </div>
                  <button type="submit" className="w-full py-4 bg-red-600 text-black font-black uppercase text-[9px] tracking-[0.4em] hover:bg-white transition-all active:scale-[0.98]">
                    Authenticate Node
                  </button>
                  <button onClick={() => setAppState(DetailedState.PRANK)} type="button" className="w-full py-2 text-red-600/40 hover:text-red-600 text-[8px] font-black uppercase transition-all">
                    Abort Access
                  </button>
                </form>
                <div className="mt-8 text-[7px] text-red-600/20 text-center uppercase tracking-widest font-bold">
                  Hint: Try developer's name
                </div>
            </div>
          ) : (
            /* ACTUAL ADMIN PANEL CONTENT */
            <div className="max-w-3xl w-full border-2 border-[#00ff41]/40 p-1 bg-black shadow-[0_0_100px_rgba(0,255,65,0.2)] my-10 relative animate-fadeIn">
              <div className="flex items-center justify-between p-4 border-b border-[#00ff41]/30 bg-[#00ff41]/5 sticky top-0 bg-black z-10">
                <div className="flex items-center gap-2.5">
                   <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
                   <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
                   <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-[10px] font-black tracking-[0.5em] text-[#00ff41] uppercase">Root_Console [SA_ASIF]</div>
                <button onClick={() => setAppState(DetailedState.PRANK)} className="text-[#00ff41] text-xs font-bold hover:text-white transition-colors">×</button>
              </div>

              <div className="p-8 pb-12 max-h-[80vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                  <div className="space-y-8">
                    <div className="flex justify-center face-3d">
                      <a href={FB_LINK_DEFAULT} target="_blank" rel="noopener noreferrer" className="bg-[#1877F2] p-10 rounded-[2.5rem] shadow-2xl hover:scale-110 transition-transform relative group">
                        <div className="absolute inset-0 bg-[#1877F2] rounded-[2.5rem] animate-ping opacity-10"></div>
                        <svg viewBox="0 0 24 24" fill="white" className="w-16 h-16">
                          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                        </svg>
                      </a>
                    </div>
                    <div className="text-center">
                      <h2 className="text-3xl font-black text-[#00ff41] tracking-[0.5em] uppercase glitch" data-text="SA ASIF">SA ASIF</h2>
                      <div className="text-[10px] text-[#00ff41]/40 tracking-[0.3em] font-bold mt-2 uppercase">Systems Engineer / Exploit Developer</div>
                    </div>
                  </div>

                  <div className="flex flex-col h-full bg-black/50 border border-[#00ff41]/20 p-5 font-mono overflow-hidden">
                    <div className="text-[10px] font-black text-[#00ff41] mb-4 border-b border-[#00ff41]/20 pb-2 uppercase tracking-widest flex justify-between">
                      <span>LIVE_LOGS</span>
                      <span className="animate-pulse">●</span>
                    </div>
                    <div className="flex-1 space-y-2 text-[8px] text-[#00ff41]/80 max-h-48 overflow-y-auto custom-scrollbar">
                      {ADMIN_LOGS.map((log, i) => (
                        <div key={i} className="animate-fadeIn">{log}</div>
                      ))}
                      <div className="text-red-500 font-bold">> THREAT: PORT_SCAN_DETECTED</div>
                      <div className="text-[#00ff41]">> NEW_VICTIM: ID_49203_FB_INJECT</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <a href={FB_LINK_DEFAULT} target="_blank" rel="noopener noreferrer" className="block w-full py-4 bg-[#1877F2] text-white font-black uppercase tracking-[0.5em] text-[10px] text-center shadow-[0_0_30px_rgba(24,119,242,0.4)] hover:brightness-110 transition-all transform active:scale-[0.98]">
                    Verify Admin Identity
                  </a>
                  <button onClick={() => setAppState(DetailedState.PRANK)} className="w-full py-3 text-[#00ff41]/40 border border-[#00ff41]/10 font-black uppercase text-[9px] hover:text-[#00ff41] transition-all tracking-[0.4em]">
                    Disconnect Session
                  </button>
                </div>
              </div>

              <div className="absolute bottom-0 right-0 p-3 opacity-10 pointer-events-none text-[6px] font-black tracking-widest uppercase">
                Auth: ASIF_ROOT_VERIFIED
              </div>
            </div>
          )}
        </div>
      )}

      {popups.map(p => (
        <Popup key={p.id} data={p} onClose={(id) => setPopups(prev => prev.filter(x => x.id !== id))} />
      ))}

      <style>{`
        @keyframes scan { 0% { top: 0; } 100% { top: 100%; } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-scan { animation: scan 2.5s linear infinite; }
        .animate-blink { animation: blink 0.9s infinite; }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        
        .glitch { position: relative; }
        .glitch::before, .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: black;
        }
        .glitch::before { left: 2px; text-shadow: -2px 0 #ff00c1; clip: rect(44px, 450px, 56px, 0); animation: glitch-anim 5s infinite linear alternate-reverse; }
        .glitch::after { left: -2px; text-shadow: -2px 0 #00fff9, 2px 2px #ff00c1; clip: rect(44px, 450px, 56px, 0); animation: glitch-anim2 5s infinite linear alternate-reverse; }
        
        @keyframes glitch-anim { 0% { clip: rect(31px, 9999px, 94px, 0); } 100% { clip: rect(61px, 9999px, 83px, 0); } }
        @keyframes glitch-anim2 { 0% { clip: rect(72px, 9999px, 5px, 0); } 100% { clip: rect(2px, 9999px, 55px, 0); } }

        .face-3d { transform-style: preserve-3d; perspective: 1000px; }
        .animate-pulse-border { animation: pulse-border 2.5s infinite ease-in-out; }
        @keyframes pulse-border {
          0%, 100% { border-color: rgba(220, 38, 38, 0.8); box-shadow: 0 0 50px rgba(220, 38, 38, 0.2); }
          50% { border-color: rgba(220, 38, 38, 0.3); box-shadow: 0 0 20px rgba(220, 38, 38, 0.1); }
        }
        
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #00ff4133; border-radius: 2px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #00ff4166; }
      `}</style>
    </div>
  );
};

export default App;
