import { useRef, useState } from "react";
import "./App.css";

function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [captured, setCaptured] = useState(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraOn(true);
    } catch (error) {
      alert("Camera access denied or not available");
      console.error(error);
    }
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    const context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    );

    setCaptured(canvas.toDataURL("image/png"));
  };

  return (
    <div className="container">
      <h1>📷 Face Detection System</h1>

      <p className="subtitle">
        AI-powered face detection using webcam
      </p>

      <button onClick={startCamera}>
        Start Camera
      </button>

      <button
        onClick={capturePhoto}
        style={{ marginLeft: "10px" }}
      >
        📸 Capture Photo
      </button>

      <div className="video-container">
        <video
          ref={videoRef}
          autoPlay
          playsInline
        />
      </div>

      {cameraOn && (
        <h3 className="status">
          ✅ Camera Active
        </h3>
      )}

      <canvas
        ref={canvasRef}
        style={{ display: "none" }}
      ></canvas>

      {captured && (
        <div style={{ marginTop: "20px" }}>
          <h3>Captured Image</h3>

          <img
            src={captured}
            alt="Captured"
            style={{
              width: "400px",
              maxWidth: "100%",
              borderRadius: "10px",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default App;