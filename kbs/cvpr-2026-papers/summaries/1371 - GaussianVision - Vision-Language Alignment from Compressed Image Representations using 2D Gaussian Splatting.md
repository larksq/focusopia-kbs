---
doc_type: short
full_text: sources/1371 - GaussianVision - Vision-Language Alignment from Compressed Image Representations using 2D Gaussian Splatting.md
---

# 1371. GaussianVision: Vision-Language Alignment from Compressed Image Representations using 2D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** GaussianVision: Vision-Language Alignment from Compressed Image Representations using 2D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Omri_GaussianVision_Vision-Language_Alignment_from_Compressed_Image_Representations_using_2D_Gaussian_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Omri_GaussianVision_Vision-Language_Alignment_from_Compressed_Image_Representations_using_2D_Gaussian_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern vision-language pipelines are driven by RGB vision encoders trained on massive image-text
corpora. While these pipelines have enabled impressive zero-shot capabilities and strong transfer
across tasks, they still inherit two structural inefficiencies from the pixel domain: (i)
transmitting dense RGB images from edge devices to the cloud is energy-intensive and costly, and
(ii) patch-based tokenization explodes sequence length, stressing attention budgets and context
limits. We explore 2D Gaussian Splatting (2DGS) as an alternative visual substrate for alignment: a
compact, spatially adaptive representation that parameterizes images by a set of colored anisotropic
Gaussians. We develop a scalable 2DGS pipeline with structured initialization, luminance-aware
pruning, and batched CUDA kernels, achieving over 90x faster fitting and 97% GPU utilization
compared to prior implementations. We further adapt contrastive language-image pre-training (CLIP)
to 2DGS by reusing a frozen RGB-based transformer backbone with a lightweight splat-aware input stem
and a perceiver resampler, training only 9.7 - 13.8% of the total parameters. On a 12.8M dataset
from DataComp, GS encoders yield competitive zero-shot performance on 38 datasets from the CLIP
benchmark while compressing inputs 3-23.5x relative to pixels. When integrated into a full
end-to-end LLaVA-style visual-language model (VLM), GS encoders consistently outperform the RGB VLM
baseline across six VQA benchmarks, often with reduced token counts, demonstrating that a
transmission-efficient, structured Gaussian representation can match or surpass pixel-based models
in downstream multimodal reasoning. Our codebase can be found at https://github.com/
Tambe-Lab/GaussianVision.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1371 - GaussianVision - Vision-Language Alignment from Compressed Image Representations using 2D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Omri, Yasmine, Ding, Connor, Weissman, Tsachy, Tambe, Thierry

