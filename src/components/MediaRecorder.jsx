import React, { useState, useRef, useEffect } from 'react';
import { Mic, Video, Square, Play, Trash2, Camera, AlertTriangle, Check, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MediaRecorderComponent = () => {
  const { mediaLogs, addMediaLog, deleteMediaLog } = useApp();

  const [activeTab, setActiveTab] = useState('audio'); // 'audio' | 'video'
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  
  // Camera WebRTC states
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraError, setCameraError] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);

  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  // Audio recording handlers
  const startAudioRecording = async () => {
    try {
      audioChunksRef.current = [];
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64data = reader.result;
          addMediaLog('audio', base64data);
          setAudioUrl(base64data);
        };
        // Close audio track
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      console.error('Microphone access denied:', err);
      alert('Microphone access denied. Please grant permissions in your browser settings.');
    }
  };

  const stopAudioRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  // Camera WebRTC handlers
  const startCamera = async () => {
    try {
      setCameraError(null);
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Camera access denied:', err);
      setCameraError('Camera access denied. Please enable camera permissions.');
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
  };

  const captureSnapshot = () => {
    if (videoRef.current && cameraStream) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setCapturedImage(dataUrl);
      addMediaLog('video', dataUrl); // Save image snapshot
      stopCamera();
    }
  };

  useEffect(() => {
    if (activeTab === 'video') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [activeTab]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-premium">
      {/* Tab Selectors */}
      <div className="flex bg-slate-50 dark:bg-slate-850 p-1 rounded-2xl mb-4 border border-slate-100 dark:border-slate-800/50">
        <button
          onClick={() => setActiveTab('audio')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 outline-none ${
            activeTab === 'audio'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-md'
              : 'text-slate-450 dark:text-slate-500 hover:text-slate-700'
          }`}
        >
          <Mic className="w-4 h-4 text-secondary" />
          <span>Ambient Audio</span>
        </button>
        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 outline-none ${
            activeTab === 'video'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-md'
              : 'text-slate-450 dark:text-slate-500 hover:text-slate-700'
          }`}
        >
          <Video className="w-4 h-4 text-ai" />
          <span>Camera Evidence</span>
        </button>
      </div>

      {/* AUDIO RECORDING CONTENT */}
      {activeTab === 'audio' && (
        <div className="space-y-4 text-center">
          <div className="bg-slate-50 dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center min-h-[140px]">
            {isRecording ? (
              <div className="space-y-3">
                <div className="flex items-center gap-1 justify-center">
                  {[...Array(6)].map((_, i) => (
                    <span
                      key={i}
                      className="w-1.5 h-6 bg-rose-500 rounded-full animate-pulse"
                      style={{ animationDelay: `${i * 0.1}s`, height: `${Math.random() * 20 + 8}px` }}
                    ></span>
                  ))}
                </div>
                <p className="text-xl font-mono font-black text-rose-500 dark:text-rose-450">
                  {formatTime(recordingTime)}
                </p>
                <p className="text-[10px] uppercase font-black text-slate-450 tracking-wider">
                  Recording ambient evidence...
                </p>
              </div>
            ) : (
              <div className="text-slate-400 dark:text-slate-550 flex flex-col items-center">
                <Volume2 className="w-10 h-10 text-secondary mb-2 opacity-60" />
                <p className="text-xs font-semibold">No active audio capture</p>
                <p className="text-[9px] text-slate-400 dark:text-slate-500 mt-1 max-w-[200px]">
                  Clips are saved locally in the browser and attached to emergency SOS.
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            {isRecording ? (
              <button
                onClick={stopAudioRecording}
                className="flex-1 py-3.5 px-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>Stop and Save Capture</span>
              </button>
            ) : (
              <button
                onClick={startAudioRecording}
                className="flex-1 py-3.5 px-4 rounded-2xl bg-secondary hover:bg-secondary-hover text-white text-xs font-black flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
              >
                <Mic className="w-4 h-4" />
                <span>Start Audio Recording</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* CAMERA / SNAPSHOT CONTENT */}
      {activeTab === 'video' && (
        <div className="space-y-4">
          <div className="relative bg-black rounded-2xl overflow-hidden aspect-video border border-slate-800 flex items-center justify-center">
            {cameraError ? (
              <div className="p-4 text-center text-slate-400">
                <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                <p className="text-xs font-semibold">{cameraError}</p>
                <button
                  onClick={startCamera}
                  className="mt-3 text-xs bg-slate-800 text-white py-1.5 px-3 rounded-xl hover:bg-slate-700"
                >
                  Retry Access
                </button>
              </div>
            ) : cameraStream ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover transform -scale-x-100"
              />
            ) : capturedImage ? (
              <img
                src={capturedImage}
                alt="Captured Safety Snapshot"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-slate-500 text-xs">Starting camera feed...</div>
            )}
          </div>

          <div className="flex gap-2">
            {cameraStream ? (
              <button
                onClick={captureSnapshot}
                className="flex-1 py-3.5 px-4 rounded-2xl bg-ai hover:bg-ai-hover text-white text-xs font-black flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>Capture Snapshot</span>
              </button>
            ) : (
              <button
                onClick={startCamera}
                className="flex-1 py-3.5 px-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
              >
                <Video className="w-4 h-4" />
                <span>Restart Camera</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Captured Evidence List */}
      {mediaLogs.length > 0 && (
        <div className="mt-5 border-t border-slate-50 dark:border-slate-850 pt-4">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">
            Captured Safety Evidence ({mediaLogs.length})
          </h4>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
            {mediaLogs.map((log) => (
              <div
                key={log.id}
                className="bg-slate-50 dark:bg-slate-850/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-slate-200/50 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    {log.type === 'audio' ? (
                      <Mic className="w-4 h-4 text-secondary" />
                    ) : (
                      <Video className="w-4 h-4 text-ai" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-slate-900 dark:text-white capitalize">
                      {log.type} Clip
                    </p>
                    <p className="text-[8px] text-slate-400 dark:text-slate-500">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {log.type === 'audio' ? (
                    <audio src={log.dataUrl} controls className="w-32 h-6 scale-90" />
                  ) : (
                    <a
                      href={log.dataUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-500 text-[9px] font-bold border border-slate-200 dark:border-slate-700"
                    >
                      View Image
                    </a>
                  )}
                  <button
                    onClick={() => deleteMediaLog(log.id)}
                    className="p-2 text-rose-550 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors"
                    title="Delete capture"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaRecorderComponent;
