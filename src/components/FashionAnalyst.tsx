import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera, Upload, RefreshCw, Check, AlertCircle, Sparkles,
  ChevronRight, Loader2, Palette, Shirt, Gem, Sun, Target, UserCircle2
} from 'lucide-react';
import { analyzeFashion, FashionRecommendation } from '../services/geminiService';

export const FashionAnalyst: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recommendation, setRecommendation] = useState<FashionRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUsingCamera, setIsUsingCamera] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'outfits' | 'palette'>('overview');
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const pollRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  const videoCallbackRef = useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node;
    if (!node || !streamRef.current) {
      console.log('Video callback: node or stream not ready', { hasNode: !!node, hasStream: !!streamRef.current });
      return;
    }
    
    console.log('Setting up video element with stream...');
    node.srcObject = streamRef.current;
    node.muted = true;
    node.playsInline = true;
    node.autoplay = true;
    
    // Add event listeners
    node.onloadedmetadata = () => {
      console.log('Video metadata loaded');
    };
    
    node.onloadeddata = () => {
      console.log('Video data loaded');
    };
    
    node.oncanplay = () => {
      console.log('Video can play');
    };
    
    const play = async () => {
      try {
        console.log('Attempting to play video...');
        await node.play();
        console.log('Video play() succeeded');
        
        // Poll for video dimensions
        pollRef.current = window.setInterval(() => {
          if (node.videoWidth > 0 && node.videoHeight > 0) {
            console.log('Video dimensions detected:', node.videoWidth, 'x', node.videoHeight);
            setCameraReady(true);
            if (pollRef.current) clearInterval(pollRef.current);
          } else {
            console.log('Waiting for video dimensions...', { width: node.videoWidth, height: node.videoHeight });
          }
        }, 200);
        
        // Force ready after 3 seconds even if dimensions not detected
        setTimeout(() => {
          console.log('Forcing camera ready after 3s timeout');
          if (pollRef.current) clearInterval(pollRef.current);
          setCameraReady(true);
        }, 3000);
      } catch (err) {
        console.error('Video play() failed:', err);
        setError('Camera video failed to start. Try refreshing the page or use "Upload Photo" instead.');
        stopCamera();
      }
    };
    
    // Small delay to ensure stream is fully attached
    setTimeout(play, 100);
  }, []);

  const startCamera = async () => {
    try {
      setError(null);
      setCameraReady(false);
      
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera not supported in this browser. Please use Chrome, Firefox, or Safari.');
      }
      
      console.log('Requesting camera access...');
      
      // Try with simpler constraints first
      let ms: MediaStream;
      try {
        ms = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode: 'user', 
            width: { ideal: 1280 }, 
            height: { ideal: 720 } 
          },
        });
      } catch (firstError) {
        console.warn('Failed with ideal constraints, trying basic constraints...', firstError);
        // Fallback to basic constraints
        ms = await navigator.mediaDevices.getUserMedia({
          video: true
        });
      }
      
      console.log('Camera access granted!', ms.getTracks());
      console.log('Video track settings:', ms.getVideoTracks()[0]?.getSettings());
      
      streamRef.current = ms;
      setIsUsingCamera(true);
    } catch (err: any) {
      console.error('Camera error:', err);
      console.error('Error name:', err.name);
      console.error('Error message:', err.message);
      
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError('Camera permission denied. Please allow camera access in your browser settings and refresh the page.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setError('No camera found. Please connect a camera and try again.');
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        setError('Camera is already in use by another application. Please close other apps using the camera.');
      } else if (err.name === 'OverconstrainedError' || err.name === 'ConstraintNotSatisfiedError') {
        setError('Camera constraints not supported. Please try uploading a photo instead.');
      } else {
        setError(err.message || 'Unable to access camera. Please try uploading a photo instead.');
      }
    }
  };

  const stopCamera = () => {
    if (pollRef.current) clearInterval(pollRef.current);
    if (videoRef.current) videoRef.current.srcObject = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setIsUsingCamera(false);
    setCameraReady(false);
  };

  const captureImage = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0);
      setImage(canvas.toDataURL('image/jpeg'));
      stopCamera();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const r = new FileReader();
      r.onloadend = () => setImage(r.result as string);
      r.readAsDataURL(file);
    }
  };

  const processAnalysis = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      // Use environment variable for API URL, fallback to local development
      const apiUrl = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiUrl}/api/analyze-fashion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Analysis failed');
      }

      const result = await res.json();
      setRecommendation(result);
    } catch (err) {
      console.error('Analysis error:', err);
      if (err instanceof Error) {
        if (err.message.includes('Failed to fetch')) {
          setError('Cannot connect to the analysis server. Make sure the backend is running: cd backend && python app.py');
        } else {
          setError(err.message);
        }
      } else {
        setError('Analysis failed. Please try again with a clearer photo.');
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setRecommendation(null);
    setError(null);
    setActiveTab('overview');
    stopCamera();
  };

  return (
    <div className="min-h-screen pt-20 pb-32 bg-black transition-colors duration-300">
      {/* Hero Header */}
      <div className="text-center mb-16 px-6 pt-12">
        <motion.p
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="font-sans font-bold text-[10px] uppercase mb-4 tracking-[0.4em] text-refresh-accent"
        >
          {recommendation ? 'Profile Complete' : 'REFRESH · Fashion Intelligence'}
        </motion.p>
        <motion.h1
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="text-6xl md:text-8xl font-serif tracking-tighter mb-8 text-white uppercase italic leading-[0.9]"
        >
          {recommendation
            ? <>Your Fashion<br />Identity.</>
            : <>Your Colour.<br />Your Style.</>}
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
          className="text-zinc-500 max-w-2xl mx-auto italic font-serif text-xl leading-relaxed"
        >
          {recommendation
            ? 'A personalised fashion profile built around your natural colouring and features.'
            : 'Take a photo and our AI reads your skin tone, colouring, and features to recommend the exact colours and fashion styles that work for you.'}
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left — Capture */}
          <div className="lg:col-span-5 space-y-8">
            <div className="relative aspect-[3/4] bg-zinc-950 rounded-[40px] overflow-hidden border border-zinc-800 shadow-2xl shadow-black/50">
              <AnimatePresence mode="wait">

                {/* Initial */}
                {!image && !isUsingCamera && (
                  <motion.div key="init" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center p-12 m-6 border-2 border-dashed border-zinc-800 rounded-[28px]">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 4 }}
                      className="w-28 h-28 rounded-full bg-zinc-900 flex items-center justify-center mb-10 text-zinc-500 border border-zinc-700"
                    >
                      <UserCircle2 size={56} strokeWidth={0.5} />
                    </motion.div>
                    <h3 className="font-serif italic text-3xl text-white mb-4 tracking-tighter">Your Portrait</h3>
                    <p className="font-serif italic text-zinc-500 mb-10 leading-relaxed text-center max-w-xs">
                      Face the camera in natural light. The clearer the photo, the more precise your colour and style profile.
                    </p>
                    <div className="flex flex-col gap-4 w-full max-w-xs">
                      <button onClick={startCamera}
                        className="w-full bg-white text-black py-4 rounded-2xl font-sans font-bold text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-zinc-200 transition-all shadow-lg">
                        <Camera size={16} /> Live Capture
                      </button>
                      <button onClick={() => fileInputRef.current?.click()}
                        className="w-full border border-zinc-700 text-white py-4 rounded-2xl font-sans font-bold text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-zinc-900 transition-all">
                        <Upload size={16} /> Upload Photo
                      </button>
                      <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                    </div>
                  </motion.div>
                )}

                {/* Camera */}
                {isUsingCamera && (
                  <motion.div key="cam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black">
                    <video 
                      ref={videoCallbackRef} 
                      autoPlay 
                      playsInline 
                      muted 
                      className="w-full h-full object-cover"
                      style={{ backgroundColor: '#000' }}
                    />
                    {!cameraReady && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <div className="text-center">
                          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-white opacity-60 mb-4 mx-auto w-fit">
                            <Loader2 size={48} strokeWidth={1} />
                          </motion.div>
                          <p className="text-white text-sm">Initializing camera...</p>
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 border-[40px] border-black/50 flex items-center justify-center pointer-events-none">
                      <div className="w-48 h-64 border border-white/20 rounded-[5rem] border-dashed" />
                    </div>
                    <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4">
                      <button onClick={stopCamera}
                        className="bg-zinc-800/80 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-sans font-bold text-[10px] uppercase tracking-widest">
                        Exit
                      </button>
                      <button onClick={captureImage} disabled={!cameraReady}
                        className="bg-white text-black px-8 py-4 rounded-2xl font-sans font-bold text-[10px] uppercase tracking-widest shadow-2xl disabled:opacity-50 hover:scale-105 transition-transform">
                        Capture
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Preview */}
                {image && (
                  <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
                    <img src={image} alt="Your photo" className="w-full h-full object-cover" />
                    {isAnalyzing && (
                      <div className="absolute inset-0 bg-black/70 backdrop-blur-md flex flex-col items-center justify-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }} className="mb-6 text-white opacity-40">
                          <Loader2 size={64} strokeWidth={1} />
                        </motion.div>
                        <p className="font-serif italic text-2xl text-white tracking-tighter mb-2">Reading Your Colours...</p>
                        <p className="font-sans text-xs text-zinc-500 uppercase tracking-widest">AI analysing skin tone, colouring & features</p>
                      </div>
                    )}
                    {!isAnalyzing && !recommendation && (
                      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4">
                        <button onClick={() => setImage(null)}
                          className="bg-zinc-800/80 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-sans font-bold text-[10px] uppercase tracking-widest">
                          Retake
                        </button>
                        <button onClick={processAnalysis}
                          className="bg-white text-black px-8 py-4 rounded-2xl font-sans font-bold text-[10px] uppercase tracking-widest shadow-2xl flex items-center gap-2">
                          <Sparkles size={14} /> Get My Style
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-3 p-4 bg-red-950/30 text-red-400 rounded-2xl text-sm font-medium border border-red-900/30">
                <div className="flex items-center gap-3">
                  <AlertCircle size={18} className="flex-shrink-0" /> 
                  <span>{error}</span>
                </div>
                {error.includes('permission') && (
                  <div className="text-xs text-red-300 pl-7">
                    <p className="mb-2 font-bold">How to fix:</p>
                    <ol className="list-decimal list-inside space-y-1">
                      <li>Click the camera icon in your browser's address bar</li>
                      <li>Select "Allow" for camera access</li>
                      <li>Refresh the page and try again</li>
                    </ol>
                  </div>
                )}
              </motion.div>
            )}

            {/* Tips */}
            {!recommendation && !isAnalyzing && (
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: <Sun size={16} />, title: 'Natural Light', sub: 'Soft daylight reads your true colouring' },
                  { icon: <Target size={16} />, title: 'Face Forward', sub: 'Full face visible for best results' },
                  { icon: <Palette size={16} />, title: 'Colour First', sub: 'AI maps your palette before your style' },
                ].map((f, i) => (
                  <div key={i} className="p-5 bg-zinc-950 rounded-2xl border border-zinc-800 text-center">
                    <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center mx-auto mb-3 text-zinc-500">{f.icon}</div>
                    <p className="font-sans font-bold text-[9px] text-zinc-400 uppercase tracking-widest mb-1">{f.title}</p>
                    <p className="font-serif text-[11px] text-zinc-600 italic">{f.sub}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right — Results */}
          <div className="lg:col-span-7 min-h-[500px]">
            <AnimatePresence mode="wait">

              {/* Empty state */}
              {!recommendation && !isAnalyzing && (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center py-32 border-2 border-dashed border-zinc-900 rounded-[40px]">
                  <Sparkles size={56} className="text-zinc-900 mb-6" />
                  <p className="text-zinc-600 uppercase tracking-widest text-[10px] font-bold text-center px-12 max-w-sm">
                    Upload or capture a portrait to get your personalised REFRESH colour and fashion profile.
                  </p>
                </motion.div>
              )}

              {/* Loading */}
              {isAnalyzing && (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center py-32">
                  <div className="flex gap-2 mb-6">
                    {[0, 1, 2].map(i => (
                      <motion.div key={i}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                        className="w-3 h-3 bg-white rounded-full"
                      />
                    ))}
                  </div>
                  <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold animate-pulse">
                    Building Your Fashion Profile...
                  </p>
                </motion.div>
              )}

              {/* Results */}
              {recommendation && (
                <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

                  {/* Archetype + Confidence */}
                  <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] p-8 md:p-10">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <p className="font-sans font-bold text-[10px] text-zinc-500 uppercase tracking-[0.3em] mb-3">
                          Your Fashion Archetype
                        </p>
                        <div className="flex items-center gap-3">
                          <Check className="text-refresh-accent flex-shrink-0" size={20} />
                          <h2 className="text-4xl md:text-5xl font-serif italic text-white uppercase tracking-tighter">
                            {recommendation.type}
                          </h2>
                        </div>
                      </div>
                      {recommendation.confidenceScore && (
                        <div className="text-right flex-shrink-0 ml-4">
                          <p className="font-sans font-bold text-[9px] text-zinc-600 uppercase tracking-widest mb-1">Match</p>
                          <span className="font-serif italic text-4xl text-refresh-accent">{recommendation.confidenceScore}%</span>
                        </div>
                      )}
                    </div>
                    {recommendation.stylePersonality && (
                      <p className="font-serif italic text-lg text-zinc-400 border-t border-zinc-800 pt-6 leading-relaxed">
                        "{recommendation.stylePersonality}"
                      </p>
                    )}
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-2">
                    {(['overview', 'outfits', 'palette'] as const).map(tab => (
                      <button key={tab} onClick={() => setActiveTab(tab)}
                        className={`px-6 py-3 rounded-xl font-sans font-bold text-[10px] uppercase tracking-widest transition-all ${
                          activeTab === tab
                            ? 'bg-white text-black'
                            : 'bg-zinc-950 text-zinc-500 border border-zinc-800 hover:text-white'
                        }`}>
                        {tab === 'overview' ? 'Colours & Style' : tab === 'outfits' ? 'Outfits' : 'Colour DNA'}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">

                    {/* OVERVIEW */}
                    {activeTab === 'overview' && (
                      <motion.div key="overview" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-6">

                        {/* Colour Palette + Reasoning */}
                        <div className="bg-zinc-950 border border-zinc-800 rounded-[28px] p-8">
                          <div className="flex items-center gap-2 mb-3">
                            <Palette size={14} className="text-zinc-500" />
                            <p className="font-sans font-bold text-[10px] text-zinc-500 uppercase tracking-[0.3em]">Your Colour Palette</p>
                          </div>
                          <p className="text-2xl font-serif text-white italic mb-5">{recommendation.color}</p>
                          <p className="text-zinc-400 leading-relaxed font-serif italic">{recommendation.reasoning}</p>
                        </div>

                        {/* Accessories */}
                        {recommendation.accessories && recommendation.accessories.length > 0 && (
                          <div className="bg-zinc-950 border border-zinc-800 rounded-[28px] p-8">
                            <div className="flex items-center gap-2 mb-5">
                              <Gem size={14} className="text-zinc-500" />
                              <p className="font-sans font-bold text-[10px] text-zinc-500 uppercase tracking-[0.3em]">Key Accessories</p>
                            </div>
                            <div className="flex flex-wrap gap-3">
                              {recommendation.accessories.map((item, i) => (
                                <span key={i} className="px-5 py-2.5 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-full">
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Fabrics */}
                        {recommendation.fabricRecommendations && recommendation.fabricRecommendations.length > 0 && (
                          <div className="bg-zinc-950 border border-zinc-800 rounded-[28px] p-8">
                            <p className="font-sans font-bold text-[10px] text-zinc-500 uppercase tracking-[0.3em] mb-5">Fabrics For You</p>
                            <div className="grid grid-cols-2 gap-4">
                              {recommendation.fabricRecommendations.map((fab, i) => (
                                <div key={i} className="flex items-center gap-3 p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                                  <div className="w-2 h-2 rounded-full bg-refresh-accent flex-shrink-0" />
                                  <span className="font-sans text-sm text-zinc-300 font-medium">{fab}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* OUTFITS */}
                    {activeTab === 'outfits' && (
                      <motion.div key="outfits" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-6">
                        {recommendation.outfitSuggestions && recommendation.outfitSuggestions.length > 0 ? (
                          recommendation.outfitSuggestions.map((outfit, i) => (
                            <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-[28px] p-8 group">
                              <div className="flex items-start gap-6">
                                <span className="font-serif italic text-5xl text-zinc-900 group-hover:text-zinc-700 transition-colors leading-none">
                                  0{i + 1}.
                                </span>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <Shirt size={14} className="text-zinc-500" />
                                    <p className="font-sans font-bold text-[9px] text-zinc-600 uppercase tracking-widest">{outfit.occasion}</p>
                                  </div>
                                  <h4 className="text-2xl font-serif italic text-white mb-4 tracking-tight uppercase">{outfit.name}</h4>
                                  <div className="space-y-2">
                                    {outfit.items.map((item, j) => (
                                      <div key={j} className="flex items-center gap-3 text-zinc-400 text-sm font-serif italic">
                                        <ChevronRight size={12} className="text-refresh-accent flex-shrink-0" /> {item}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-16 text-zinc-600 font-serif italic">No outfit data available.</div>
                        )}
                      </motion.div>
                    )}

                    {/* COLOUR DNA */}
                    {activeTab === 'palette' && (
                      <motion.div key="palette" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-6">
                        {recommendation.seasonalPalette ? (
                          <>
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[28px] p-8">
                              <p className="font-sans font-bold text-[10px] text-zinc-500 uppercase tracking-[0.3em] mb-3">Seasonal Colour Type</p>
                              <h3 className="text-3xl font-serif italic text-white mb-4 tracking-tight uppercase">
                                {recommendation.seasonalPalette.season}
                              </h3>
                              <p className="font-serif italic text-zinc-400 leading-relaxed">
                                {recommendation.seasonalPalette.description}
                              </p>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 rounded-[28px] p-8">
                              <p className="font-sans font-bold text-[10px] text-zinc-500 uppercase tracking-[0.3em] mb-6">Your Colour Spectrum</p>
                              <div className="flex gap-3 items-end mb-6">
                                {recommendation.seasonalPalette.colors.map((c, i) => (
                                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                    <div
                                      className="w-full h-20 rounded-xl shadow-lg border border-zinc-800 hover:scale-110 transition-transform cursor-pointer"
                                      style={{ backgroundColor: c }}
                                      title={c}
                                    />
                                    <span className="font-mono text-[9px] text-zinc-600 uppercase">{c}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="text-center py-16 text-zinc-600 font-serif italic">No colour data available.</div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Reset */}
                  <button onClick={reset}
                    className="flex items-center gap-3 text-zinc-600 hover:text-white transition-colors text-[10px] uppercase tracking-widest font-bold group mt-4">
                    <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-700" />
                    New Analysis
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
