#!/usr/bin/python3

import io
import atexit
from threading import Condition
from contextlib import asynccontextmanager

from picamera2 import Picamera2
from picamera2.encoders import JpegEncoder
from picamera2.outputs import FileOutput
from fastapi import FastAPI, HTTPException
from fastapi.responses import Response, StreamingResponse

# Global camera and streaming output
picam2 = None
output = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    global picam2, output
    try:
        picam2 = Picamera2()
        picam2.configure(picam2.create_video_configuration(main={"size": (1640, 1232)}))
        output = StreamingOutput()
        picam2.start_recording(JpegEncoder(), FileOutput(output))
        print("Camera streaming initialized successfully")
        
        # Register cleanup function
        atexit.register(cleanup_camera)
        
        yield
    except Exception as e:
        print(f"Failed to initialize camera: {e}")
        raise
    finally:
        # Shutdown
        cleanup_camera()

app = FastAPI(lifespan=lifespan)

@app.get("/image")
def get_image():
    global output
    if not output or not picam2:
        raise HTTPException(status_code=503, detail="Camera not available")
    
    try:
        with output.condition:
            output.condition.wait()
            frame = output.frame
        return Response(content=frame, media_type="image/jpeg")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to capture image: {str(e)}")

class StreamingOutput(io.BufferedIOBase):
    def __init__(self):
        self.frame = None
        self.condition = Condition()

    def write(self, buf):
        with self.condition:
            self.frame = buf
            self.condition.notify_all()

def cleanup_camera():
    global picam2
    if picam2:
        try:
            picam2.stop_recording()
            picam2.close()
            print("Camera cleaned up")
        except:
            pass
        picam2 = None

def generate_stream():
    global output
    while True:
        try:
            with output.condition:
                output.condition.wait()
                frame = output.frame
            yield (b'--FRAME\r\n'
                   b'Content-Type: image/jpeg\r\n'
                   b'Content-Length: ' + str(len(frame)).encode() + b'\r\n'
                   b'\r\n' + frame + b'\r\n')
        except Exception as e:
            print(f"Stream error: {e}")
            break

@app.get("/stream")
def stream():
    if not output or not picam2:
        raise HTTPException(status_code=503, detail="Camera not available")
    
    return StreamingResponse(
        generate_stream(),
        media_type="multipart/x-mixed-replace; boundary=FRAME"
    )

# Add this to run the server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)