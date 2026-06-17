---
doc_type: short
full_text: sources/3711 - Robust3DGSW - Toward Robust Watermarking for Quantization-Aware 3D Gaussian Splatting.md
---

# 3711. Robust3DGSW: Toward Robust Watermarking for Quantization-Aware 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Robust3DGSW: Toward Robust Watermarking for Quantization-Aware 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Robust3DGSW_Toward_Robust_Watermarking_for_Quantization-Aware_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Robust3DGSW_Toward_Robust_Watermarking_for_Quantization-Aware_3D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Although current watermarking techniques for 3D Gaussian Splatting (3DGS) are promising in
protecting the copyrights of both 3DGS models and their rendered images, they greatly suffer from
low watermark robustness and poor rendering quality when applying quantization to large 3DGS models
to accommodate resource-limited devices. To address these problems, this paper introduces a novel
two-stage quantization-aware 3DGS watermarking approach called Robust3DGSW. By properly embedding
watermarks into the mid-frequency bands of both the 3D Gaussian parameters and 2D rendered images,
the first stage of Robust3DGSW can effectively counteract the quantization-induced signal loss and
mitigate the adverse effects of watermarks on rendered images. In the second stage, Robust3DGSW
trains both 2D and 3D decoders using our proposed multi-scale adversarial perturbation approach,
alongside a gradual quantization process, which enables robust watermark extraction even under
excessive quantization. Comprehensive experimental results obtained from the well-known Blender,
LLFF, and MipNeRF-360 datasets demonstrate that, when compared to leading 3DGS watermarking
techniques, Robust3DGSW not only mitigates the negative effects of quantization on watermarks but
also enables fast rendering with high quality.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/watermarking|Watermarking]]

## Source note

- [[sources/3711 - Robust3DGSW - Toward Robust Watermarking for Quantization-Aware 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Boyu, Xia, Jun, Chen, Mingsong

