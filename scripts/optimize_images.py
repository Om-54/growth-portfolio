import os
from PIL import Image

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "public", "assets")
CERTS_DIR = os.path.join(ASSETS_DIR, "certificates")
LEMON_DIR = os.path.join(ASSETS_DIR, "lemon-ideas")


def save_resized_webp(src_path: str, dest_path: str, max_size: tuple[int, int], quality: int = 84) -> None:
    with Image.open(src_path) as im:
        has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
        converted = im.convert("RGBA" if has_alpha else "RGB")
        converted.thumbnail(max_size, Image.Resampling.LANCZOS)
        converted.save(dest_path, format="WEBP", quality=quality, method=6)
        w, h = converted.size
        size_kb = os.path.getsize(dest_path) / 1024
        print(f"{os.path.relpath(dest_path, BASE_DIR)}: {w}x{h} ({size_kb:.1f} KiB)")


SRC_IMAGES_DIR = os.path.join(BASE_DIR, "scripts", "source-images")


def main() -> None:
    save_resized_webp(
        os.path.join(SRC_IMAGES_DIR, "omprakash-logo-avatar.jpg"),
        os.path.join(ASSETS_DIR, "omprakash-avatar-sm.webp"),
        (144, 144),
        quality=84,
    )
    save_resized_webp(
        os.path.join(SRC_IMAGES_DIR, "omprakash-portrait.jpg"),
        os.path.join(ASSETS_DIR, "omprakash-portrait.webp"),
        (576, 1024),
        quality=82,
    )
    save_resized_webp(
        os.path.join(SRC_IMAGES_DIR, "lemon-ideas-logo.png"),
        os.path.join(LEMON_DIR, "lemon-ideas-logo-sm.webp"),
        (240, 120),
        quality=86,
    )

    cert_sources = [
        ("hubspot-certificate.png", "thumb-hubspot-certificate.webp"),
        ("udemy-certificate.jpg", "thumb-udemy-certificate.webp"),
        ("lemon-experience-certificate.jpg", "thumb-lemon-experience-certificate.webp"),
        ("lemon-appreciation-letter.jpg", "thumb-lemon-appreciation-letter.webp"),
    ]
    for src_name, dest_name in cert_sources:
        save_resized_webp(
            os.path.join(CERTS_DIR, src_name),
            os.path.join(CERTS_DIR, dest_name),
            (480, 360),
            quality=82,
        )


if __name__ == "__main__":
    main()
