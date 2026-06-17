---
doc_type: short
full_text: sources/0539 - Generative Video Compression with One-Dimensional Latent Representation.md
---

# 0539. Generative Video Compression with One-Dimensional Latent Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generative Video Compression with One-Dimensional Latent Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Generative_Video_Compression_with_One-Dimensional_Latent_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Generative_Video_Compression_with_One-Dimensional_Latent_Representation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in generative video codec (GVC) typically encode video into a 2D latent grid and
employ high-capacity generative decoders for reconstruction. However, this paradigm still leaves two
key challenges in fully exploiting spatial-temporal redundancy: Spatially, the 2D latent grid
inevitably preserves intra-frame redundancy due to its rigid structure, where adjacent patches
remain highly similar, thereby necessitating a higher bitrate. Temporally, the 2D latent grid is
less effective for modeling long-term correlations in a compact and semantically coherent manner, as
it hinders the aggregation of common contents across frames. To address these limitations, we
introduce Generative Video Compression with One-Dimensional (1D) Latent Representation (GVC1D).
GVC1D encodes the video data into extreme compact 1D latent tokens conditioned on both short- and
long-term contexts. Without the rigid 2D spatial correspondence, these 1D latent tokens can
adaptively attend to semantic regions and naturally facilitate token reduction, thereby reducing
spatial redundancy. Furthermore, the proposed 1D memory provides semantically rich long-term context
while maintaining low computational cost, thereby further reducing temporal redundancy. Experimental
results indicate that GVC1D attains superior compression efficiency, where it achieves bitrate
reductions of 60.4% under LPIPS and 68.8% under DISTS on the HEVC Class B dataset, surpassing the
previous video compression methods.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/0539 - Generative Video Compression with One-Dimensional Latent Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Zihan, Jia, Zhaoyang, Xue, Naifu, Li, Jiahao, Li, Bin, Guo, Zongyu, Zhang, Xiaoyi, Chen, Zhenghao, Li, Houqiang, Lu, Yan

