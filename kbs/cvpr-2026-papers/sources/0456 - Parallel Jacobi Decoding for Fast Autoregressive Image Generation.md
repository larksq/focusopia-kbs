---
doc_type: source
venue: CVPR 2026
paper_index: 456
---

# 0456. Parallel Jacobi Decoding for Fast Autoregressive Image Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liao_Parallel_Jacobi_Decoding_for_Fast_Autoregressive_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liao_Parallel_Jacobi_Decoding_for_Fast_Autoregressive_Image_Generation_CVPR_2026_paper.pdf
- Authors: Liao, Boya, Li, Ying, Jian, Siyong, Wang, Huan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0456 - Parallel Jacobi Decoding for Fast Autoregressive Image Generation]]

## Concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Abstract

Autoregressive (AR) models have demonstrated remarkable performance in generating high-fidelity
images. However, their inherently sequential next-token prediction leads to significantly slows
inference. Recent studies have introduced Jacobi-style decoding to accelerate autoregressive image
generation. Extending the draft sequence initially improves efficiency, yet the acceleration quickly
saturates as error propagation in the one-dimensional sequence hinders convergence.Observing that
images exhibit strong local spatial correlations, we propose Parallel Jacobi Decoding (PJD), a
training-free decoding approach that expands draft tokens in the two-dimensional spatial domain to
enable efficient spatially parallel refinement.PJD adjusts the attention mask to mitigate error
accumulation and improve convergence stability. Extensive experiments on diverse datasets show that
PJD achieves **4.8x-6.4x** acceleration across multiple autoregressive image generation models while
maintaining competitive generation quality.

