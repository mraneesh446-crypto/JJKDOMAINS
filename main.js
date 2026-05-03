const videoElement = document.getElementById('input_video');
const canvasElement = document.getElementById('output_canvas');
const canvasCtx = canvasElement.getContext('2d');

const domainContainer = document.getElementById('domain-container');
const domainStatus = document.getElementById('domain-status');
const energyFill = document.getElementById('energy-fill');
const cameraLoading = document.getElementById('camera-loading');

const signGojo = document.getElementById('sign-gojo');
const signSukuna = document.getElementById('sign-sukuna');
const signCancel = document.getElementById('sign-cancel');

let currentDomain = 'none'; // 'none', 'unlimited-void', 'malevolent-shrine'
let energyLevel = 0;
let consecutiveFrames = 0;
const REQUIRED_FRAMES = 15; // Frames needed to trigger domain

function onResults(results) {
    if (cameraLoading) cameraLoading.style.display = 'none';

    // Set canvas dimensions to match video to maintain aspect ratio
    if(canvasElement.width !== videoElement.videoWidth) {
        canvasElement.width = videoElement.videoWidth;
        canvasElement.height = videoElement.videoHeight;
    }

    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    
    // Check if hands exist
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        let detectedSignsInFrame = [];
        
        for (const landmarks of results.multiHandLandmarks) {
            // Draw skeleton
            window.drawConnectors(canvasCtx, landmarks, window.HAND_CONNECTIONS, {color: 'rgba(255, 255, 255, 0.5)', lineWidth: 2});
            window.drawLandmarks(canvasCtx, landmarks, {color: getEnergyColor(), lineWidth: 1, radius: 4});
            
            detectedSignsInFrame.push(detectGesture(landmarks));
        }

        const bestSign = detectedSignsInFrame.find(s => s !== 'none') || 'none';
        handleSignDetection(bestSign);

    } else {
        // Decay energy and reset consecutive frames if no hand
        energyLevel = Math.max(0, energyLevel - 2);
        consecutiveFrames = 0;
        updateUI();
    }
    
    canvasCtx.restore();
}

const hands = new window.Hands({locateFile: (file) => {
    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
}});

hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.6,
    minTrackingConfidence: 0.6
});
hands.onResults(onResults);

const camera = new window.Camera(videoElement, {
    onFrame: async () => {
        await hands.send({image: videoElement});
    },
    width: 640,
    height: 480
});
camera.start();

function detectGesture(landmarks) {
    // Digits indices: Thumb (4), Index (8), Middle (12), Ring (16), Pinky (20)
    // Base indices: Thumb (2), Index (5), Middle (9), Ring (13), Pinky (17)
    
    // In mediapipe, a lower 'y' value means higher on screen.
    const isFingerUp = (tipIdx, pipIdx) => {
        return landmarks[tipIdx].y < landmarks[pipIdx].y;
    };
    
    const indexUp = isFingerUp(8, 6);
    const middleUp = isFingerUp(12, 10);
    const ringUp = isFingerUp(16, 14);
    const pinkyUp = isFingerUp(20, 18);
    
    // Unlimited Void (Index & Middle Up, Ring & Pinky Down)
    if (indexUp && middleUp && !ringUp && !pinkyUp) {
        return 'unlimited-void';
    }
    // Malevolent Shrine (All Fingers Up - Open Hand)
    else if (indexUp && middleUp && ringUp && pinkyUp) {
        return 'malevolent-shrine';
    }
    // Cancel (All Fingers Down - Fist)
    else if (!indexUp && !middleUp && !ringUp && !pinkyUp) {
        return 'cancel';
    }
    return 'none';
}

let lastDetected = 'none';

function handleSignDetection(sign) {
    if (sign === 'none') {
        energyLevel = Math.max(0, energyLevel - 1);
        consecutiveFrames = 0;
    } else {
        if (sign === lastDetected) {
            consecutiveFrames++;
            energyLevel = Math.min(100, energyLevel + (100 / REQUIRED_FRAMES));
        } else {
            consecutiveFrames = 1;
            lastDetected = sign;
            energyLevel = 0;
        }
        
        if (consecutiveFrames >= REQUIRED_FRAMES && currentDomain !== sign) {
            triggerDomain(sign);
            consecutiveFrames = 0; // Reset after trigger
        }
    }
    
    updateActiveSignUI(sign);
    updateUI();
}

function triggerDomain(domain) {
    if (domain === 'cancel') {
        if(currentDomain !== 'none') {
            currentDomain = 'none';
            domainStatus.innerText = 'None';
            domainContainer.className = 'domain-none';
        }
    } else if (domain === 'unlimited-void') {
        currentDomain = 'unlimited-void';
        domainStatus.innerText = 'Unlimited Void';
        domainContainer.className = 'domain-unlimited-void';
    } else if (domain === 'malevolent-shrine') {
        currentDomain = 'malevolent-shrine';
        domainStatus.innerText = 'Malevolent Shrine';
        domainContainer.className = 'domain-malevolent-shrine';
    }
}

function updateActiveSignUI(sign) {
    signGojo.classList.remove('active');
    signSukuna.classList.remove('active');
    signCancel.classList.remove('active');
    
    if (sign === 'unlimited-void') signGojo.classList.add('active');
    else if (sign === 'malevolent-shrine') signSukuna.classList.add('active');
    else if (sign === 'cancel') signCancel.classList.add('active');
}

function updateUI() {
    energyFill.style.width = `${energyLevel}%`;
}

function getEnergyColor() {
    if (currentDomain === 'unlimited-void') return '#00f3ff';
    if (currentDomain === 'malevolent-shrine') return '#ff0033';
    return '#00ffcc'; // Default
}
