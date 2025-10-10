"""Yardımcı script: ControlNet model deposunu indir."""

from __future__ import annotations

import argparse
import pathlib
from typing import Optional

from huggingface_hub import snapshot_download


DEFAULT_REPO_ID = "monster-labs/control_v1p_sd15_qrcode_monster"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "ControlNet QR Code Monster modelini Hugging Face'ten indirip "
            "yerel klasöre kaydeder."
        )
    )
    parser.add_argument(
        "--repo-id",
        default=DEFAULT_REPO_ID,
        help="İndirilecek Hugging Face model deposu ID'si",
    )
    parser.add_argument(
        "--revision",
        default=None,
        help="Opsiyonel olarak belirli bir commit/etiket",
    )
    parser.add_argument(
        "--token",
        default=None,
        help="Gerekirse kullanılacak Hugging Face erişim token'ı",
    )
    parser.add_argument(
        "--local-dir",
        default="models/controlnet-qrcode-monster",
        help="Model dosyalarının kaydedileceği klasör",
    )
    parser.add_argument(
        "--cache-dir",
        default=None,
        help="Hugging Face cache dizini (varsayılanı kullanmak için boş bırakın)",
    )
    return parser.parse_args()


def download_model(
    repo_id: str,
    local_dir: str,
    token: Optional[str] = None,
    revision: Optional[str] = None,
    cache_dir: Optional[str] = None,
) -> pathlib.Path:
    local_path = pathlib.Path(local_dir)
    local_path.mkdir(parents=True, exist_ok=True)

    snapshot_path = snapshot_download(
        repo_id=repo_id,
        revision=revision,
        token=token,
        local_dir=str(local_path),
        local_dir_use_symlinks=False,
        cache_dir=cache_dir,
    )

    return pathlib.Path(snapshot_path)


def main() -> None:
    args = parse_args()
    target_path = download_model(
        repo_id=args.repo_id,
        local_dir=args.local_dir,
        token=args.token,
        revision=args.revision,
        cache_dir=args.cache_dir,
    )
    print(f"✅ Model indirildi: {target_path}")
    print("ℹ️  CONTROLNET_MODEL_ID ortam değişkenini bu klasöre işaret edecek şekilde güncelleyin.")


if __name__ == "__main__":
    main()
