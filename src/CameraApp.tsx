import React, { useEffect, useRef, useState } from "react";

export default function CameraApp() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [photo, setPhoto] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error(error);
      setError("Failed to access camera");
    }
  };

  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    startCamera();

    return () => {
      stopCamera();
    };
  }, []);

  const takePicture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageDataUrl = canvas.toDataURL("image/png");

    setPhoto(imageDataUrl);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Camera App</h1>

      {error && <p>{error}</p>}

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: "100%",
          maxWidth: 500,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />

      <div style={{ marginTop: 16 }}>
        <button onClick={takePicture}>Take Picture</button>
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }} />

      {photo && (
        <div style={{ marginTop: 20 }}>
          <h2>Captured Photo</h2>

          <img
            src={photo}
            alt="Captured"
            style={{
              width: "100%",
              maxWidth: 500,
              borderRadius: 8,
            }}
          />
        </div>
      )}
    </div>
  );
}
