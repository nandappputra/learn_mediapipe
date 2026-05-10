import { useEffect, useRef } from "react";
import { FilesetResolver, ObjectDetector } from "@mediapipe/tasks-vision";

export default function ObjectDetectionApp() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const detectorRef = useRef<ObjectDetector | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  async function setupCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
    });

    const video = videoRef.current!;

    video.srcObject = stream;

    await video.play();
  }

  async function setupDetector() {
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm",
    );

    detectorRef.current = await ObjectDetector.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/int8/1/efficientdet_lite0.tflite",
      },

      scoreThreshold: 0.5,
      runningMode: "VIDEO",
    });
  }

  function detectLoop() {
    const video = videoRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const detector = detectorRef.current!;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    async function frame() {
      const now = performance.now();

      const result = detector.detectForVideo(video, now);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const detection of result.detections) {
        const box = detection.boundingBox;

        if (!box) continue;

        ctx.strokeRect(box.originX, box.originY, box.width, box.height);

        const category = detection.categories[0];

        ctx.fillText(
          `${category.categoryName} (${Math.round(category.score * 100)}%)`,
          box.originX,
          box.originY - 10,
        );
      }

      animationFrameRef.current = requestAnimationFrame(frame);
    }

    frame();
  }

  async function initialize() {
    await setupCamera();
    await setupDetector();
    detectLoop();
  }

  useEffect(() => {
    initialize();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div>
      <div
        style={{
          position: "relative",
          width: "fit-content",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: 800,
          }}
        />

        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
          }}
        />
      </div>
    </div>
  );
}
