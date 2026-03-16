#!/usr/bin/env python3
"""Generate images for Avenue Beauty Studio using Google Gemini API (new SDK)."""

import os
import sys
import base64
from google import genai
from google.genai import types

API_KEY = os.environ.get("GEMINI_API_KEY")
if not API_KEY:
    print("ERROR: Set your Gemini API key first:")
    print("  export GEMINI_API_KEY='your-key-here'")
    sys.exit(1)

client = genai.Client(api_key=API_KEY)

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "images")
os.makedirs(OUTPUT_DIR, exist_ok=True)

IMAGES = [
    {
        "filename": "hero-mountain.jpg",
        "prompt": (
            "A breathtaking panoramic landscape photograph of serene green rolling hills "
            "and mountain plains at golden hour with soft morning light. Lush emerald grass, "
            "gentle mist in valleys, warm sunlight filtering through. Ultra high resolution, "
            "editorial landscape photography. No people, no buildings. "
            "Colors: rich greens, soft golden light, natural tones. No text or watermarks."
        ),
    },
    {
        "filename": "studio-interior.jpg",
        "prompt": (
            "Interior photograph of a luxury modern beauty salon studio. Minimalist design "
            "with green plants, natural wood textures, large windows with soft natural light, "
            "white and olive green color palette. Elegant treatment chairs, marble surfaces. "
            "Warm and inviting atmosphere. Professional interior photography. No text or watermarks."
        ),
    },
    {
        "filename": "facial-treatment.jpg",
        "prompt": (
            "Beauty photograph of a woman receiving a luxury facial treatment at a high-end spa. "
            "Soft studio lighting, glowing skin, aesthetician hands applying treatment. "
            "Calm serene expression. Soft bokeh background with green tones. "
            "Professional beauty photography, editorial quality. No text or watermarks."
        ),
    },
    {
        "filename": "nail-art.jpg",
        "prompt": (
            "Professional photograph of an elegant manicure with artistic nail design. "
            "Clean perfectly shaped nails with subtle luxury nail art. Soft olive and neutral tones. "
            "Hands on marble surface with small green plant in background. "
            "Professional beauty photography, shallow depth of field. No text or watermarks."
        ),
    },
    {
        "filename": "lash-extensions.jpg",
        "prompt": (
            "Close-up beauty photograph of beautiful volume lash extensions. Perfect lash fans, "
            "dramatic yet natural look. Eye closed showing full lash set. Flawless skin, "
            "soft lighting, professional beauty photography. Warm tones, shallow depth of field. "
            "No text or watermarks."
        ),
    },
    {
        "filename": "brow-lamination.jpg",
        "prompt": (
            "Close-up beauty photograph showing perfect brow lamination results. Beautifully "
            "shaped fluffy brushed-up eyebrows with natural fullness. Clean skin, soft studio "
            "lighting. Professional beauty photography, warm tones. No text or watermarks."
        ),
    },
]


def generate_image(prompt, filename):
    filepath = os.path.join(OUTPUT_DIR, filename)

    if os.path.exists(filepath):
        print(f"  SKIP {filename} (already exists)")
        return True

    print(f"  Generating {filename}...", flush=True)

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash-image",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_modalities=["IMAGE", "TEXT"],
            ),
        )

        if response.candidates:
            for part in response.candidates[0].content.parts:
                if part.inline_data and part.inline_data.mime_type.startswith("image/"):
                    image_bytes = part.inline_data.data
                    with open(filepath, "wb") as f:
                        f.write(image_bytes)
                    size = len(image_bytes)
                    print(f"  DONE {filename} ({size:,} bytes)")
                    return True

        print(f"  FAIL {filename}: No image data in response")
        if response.candidates:
            for part in response.candidates[0].content.parts:
                if part.text:
                    print(f"    Response: {part.text[:200]}")
        return False

    except Exception as e:
        print(f"  FAIL {filename}: {e}")
        return False


def main():
    print("Avenue Beauty Studio — Image Generator")
    print(f"Output: {OUTPUT_DIR}\n")

    success = 0
    for img in IMAGES:
        if generate_image(img["prompt"], img["filename"]):
            success += 1

    print(f"\nDone: {success}/{len(IMAGES)} images generated")


if __name__ == "__main__":
    main()
