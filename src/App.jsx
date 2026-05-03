import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import DefaultDashboard from './components/DefaultDashboard';
import MegumiDomain from './domains/MegumiDomain';
import YutaDomain from './domains/YutaDomain';
import MahitoDomain from './domains/MahitoDomain';
import HakariDomain from './domains/HakariDomain';
import SukunaDomain from './domains/SukunaDomain';
import GojoDomain from './domains/GojoDomain';

export default function App() {
  const [currentDomain, setCurrentDomain] = useState('none');
  const [energyLevel, setEnergyLevel] = useState(0);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const cameraLoadingRef = useRef(true);

  // Gesture checking
  const REQUIRED_FRAMES = 8; // Lowered for snappier responses
  const consecutiveFrames = useRef(0);
  const lastDetected = useRef('none');

  useEffect(() => {
    const videoElement = videoRef.current;
    const canvasElement = canvasRef.current;
    const canvasCtx = canvasElement.getContext('2d');

    let camera;

    const onResults = (results) => {
      cameraLoadingRef.current = false;
      if (canvasElement.width !== videoElement.videoWidth) {
        canvasElement.width = videoElement.videoWidth;
        canvasElement.height = videoElement.videoHeight;
      }

      canvasCtx.save();
      canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
      
      // Actually draw the webcam feed so you can see yourself!
      canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);

      if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        let detectedSignsInFrame = [];

        for (const landmarks of results.multiHandLandmarks) {
          if (window.drawConnectors) {
            window.drawConnectors(canvasCtx, landmarks, window.HAND_CONNECTIONS, { color: 'rgba(255, 255, 255, 0.5)', lineWidth: 2 });
            window.drawLandmarks(canvasCtx, landmarks, { color: '#00ffcc', lineWidth: 1, radius: 4 });
          }
          detectedSignsInFrame.push(detectGesture(landmarks));
        }

        // Find the first valid sign, or 'none'
        const bestSign = detectedSignsInFrame.find(s => s !== 'none') || 'none';
        updateGestureState(bestSign);

      } else {
        setEnergyLevel(prev => Math.max(0, prev - 2));
        consecutiveFrames.current = 0;
      }
      canvasCtx.restore();
    };

    const detectGesture = (landmarks) => {
      const getDist = (point) => Math.hypot(landmarks[point].x - landmarks[0].x, landmarks[point].y - landmarks[0].y);
      const isExtended = (tip, pip) => getDist(tip) > getDist(pip);
      
      const indexUp = isExtended(8, 6);
      const middleUp = isExtended(12, 10);
      const ringUp = isExtended(16, 14);
      const pinkyUp = isExtended(20, 18);
      const thumbUp = isExtended(4, 2);

      if (indexUp && middleUp && !ringUp && !pinkyUp) return 'gojo'; 
      if (indexUp && middleUp && ringUp && pinkyUp) return 'sukuna'; 
      if (indexUp && !middleUp && !ringUp && pinkyUp) return 'megumi'; 
      if (!indexUp && !middleUp && !ringUp && pinkyUp && thumbUp) return 'mahito'; 
      if (!indexUp && !middleUp && ringUp && pinkyUp) return 'yuta'; 
      if (indexUp && !middleUp && !ringUp && !pinkyUp && thumbUp) return 'hakari'; 
      if (!indexUp && !middleUp && !ringUp && !pinkyUp) return 'cancel'; 
      return 'none';
    };

    const updateGestureState = (sign) => {
      if (sign === 'none') {
        consecutiveFrames.current = 0;
        setEnergyLevel(prev => Math.max(0, prev - 1));
      } else {
        if (sign === lastDetected.current) {
          consecutiveFrames.current++;
          setEnergyLevel(prev => Math.min(100, prev + (100 / REQUIRED_FRAMES)));
        } else {
          consecutiveFrames.current = 1;
          lastDetected.current = sign;
          setEnergyLevel(0);
        }

        if (consecutiveFrames.current >= REQUIRED_FRAMES) {
          if (sign === 'cancel') {
             setCurrentDomain('none');
          } else {
             setCurrentDomain(sign);
          }
          consecutiveFrames.current = 0;
        }
      }
    };

    if (window.Hands) {
      const hands = new window.Hands({ locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${file}` });
      hands.setOptions({ maxNumHands: 2, modelComplexity: 1, minDetectionConfidence: 0.6, minTrackingConfidence: 0.6 });
      hands.onResults(onResults);

      if (window.Camera) {
          camera = new window.Camera(videoElement, {
              onFrame: async () => { await hands.send({ image: videoElement }); },
              width: 640, height: 480
          });
          camera.start();
      }
    }

    return () => {
        if (camera) camera.stop();
    };
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden bg-black text-white relative font-sans">
        <AnimatePresence mode="wait">
           {currentDomain === 'gojo' && <GojoDomain key="gojo" />}
           {currentDomain === 'sukuna' && <SukunaDomain key="sukuna" />}
           {currentDomain === 'megumi' && <MegumiDomain key="megumi" />}
           {currentDomain === 'yuta' && <YutaDomain key="yuta" />}
           {currentDomain === 'mahito' && <MahitoDomain key="mahito" />}
           {currentDomain === 'hakari' && <HakariDomain key="hakari" />}
        </AnimatePresence>

        <DefaultDashboard 
            currentDomain={currentDomain} 
            setCurrentDomain={setCurrentDomain} 
            energyLevel={energyLevel} 
            videoRef={videoRef}
            canvasRef={canvasRef}
        />
    </div>
  )
}
