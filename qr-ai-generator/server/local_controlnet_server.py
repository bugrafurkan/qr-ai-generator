"""FastAPI tabanlı yerel ControlNet sunucusu.

Bu script, `monster-labs/control_v1p_sd15_qrcode_monster` modelini kullanarak
base64 olarak gönderilen QR kodunu AI ile dönüştürür. Varsayılan ayarlar, Expo
uygulamasındaki `generateAIQR` fonksiyonu ile uyumludur.
"""

from __future__ import annotations

import base64
import io
import os
from typing import Optional

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from PIL import Image
import torch
from diffusers import StableDiffusionControlNetPipeline, UniPCMultistepScheduler

app = FastAPI(title="ControlNet QR Code Monster v2", version="1.0.0")


class GenerateRequest(BaseModel):
    prompt: str = Field(..., description="Pozitif prompt")
    qr_image: str = Field(..., description="Base64 encode edilmiş QR görüntüsü")
    negative_prompt: Optional[str] = Field(
        "ugly, disfigured, low quality, blurry, nsfw",
        description="Negatif prompt",
    )
    num_inference_steps: int = Field(30, ge=1, le=150)
    guidance_scale: float = Field(7.5, ge=0.0, le=30.0)
    controlnet_conditioning_scale: float = Field(1.5, ge=0.1, le=3.0)


class GenerateResponse(BaseModel):
    image_base64: str


MODEL_ID = os.environ.get(
    "CONTROLNET_MODEL_ID", "monster-labs/control_v1p_sd15_qrcode_monster"
)
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
DTYPE = torch.float16 if torch.cuda.is_available() else torch.float32


def _load_pipeline() -> StableDiffusionControlNetPipeline:
    print("🔄 ControlNet pipeline yükleniyor...")
    pipe = StableDiffusionControlNetPipeline.from_pretrained(
        MODEL_ID,
        torch_dtype=DTYPE,
        safety_checker=None,
    )
    pipe.scheduler = UniPCMultistepScheduler.from_config(pipe.scheduler.config)

    if torch.cuda.is_available():
        pipe.to("cuda")
        try:
            pipe.enable_xformers_memory_efficient_attention()
        except Exception:
            print("⚠️ xFormers etkinleştirilemedi, devam ediliyor.")
    else:
        pipe.enable_model_cpu_offload()

    print("✅ Pipeline hazır!")
    return pipe


PIPELINE = _load_pipeline()


def _decode_base64_image(data: str) -> Image.Image:
    try:
        base64_data = data.split(",")[-1]
        image_bytes = base64.b64decode(base64_data)
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        return image
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Base64 görsel çözümlenemedi: {exc}")


def _encode_image(image: Image.Image) -> str:
    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    return base64.b64encode(buffer.getvalue()).decode("utf-8")


@app.get("/")
def read_root():
    return {
        "message": "ControlNet QR Code Monster v2 servisi çalışıyor",
        "model_id": MODEL_ID,
        "device": DEVICE,
        "dtype": str(DTYPE),
    }


@app.post("/generate", response_model=GenerateResponse)
def generate(request: GenerateRequest) -> GenerateResponse:
    init_image = _decode_base64_image(request.qr_image)

    with torch.inference_mode():
        result = PIPELINE(
            prompt=request.prompt,
            image=init_image,
            negative_prompt=request.negative_prompt,
            num_inference_steps=request.num_inference_steps,
            guidance_scale=request.guidance_scale,
            controlnet_conditioning_scale=request.controlnet_conditioning_scale,
        )

    generated = result.images[0]
    encoded = _encode_image(generated)
    return GenerateResponse(image_base64=encoded)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
