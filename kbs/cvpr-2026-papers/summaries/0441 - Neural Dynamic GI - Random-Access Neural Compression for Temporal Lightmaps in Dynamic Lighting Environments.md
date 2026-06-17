---
doc_type: short
full_text: sources/0441 - Neural Dynamic GI - Random-Access Neural Compression for Temporal Lightmaps in Dynamic Lighting Environments.md
---

# 0441. Neural Dynamic GI: Random-Access Neural Compression for Temporal Lightmaps in Dynamic Lighting Environments

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neural Dynamic GI: Random-Access Neural Compression for Temporal Lightmaps in Dynamic Lighting Environments
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Neural_Dynamic_GI_Random-Access_Neural_Compression_for_Temporal_Lightmaps_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Neural_Dynamic_GI_Random-Access_Neural_Compression_for_Temporal_Lightmaps_in_CVPR_2026_paper.pdf

## Abstract-backed summary

High-quality global illumination (GI) in real-time rendering is commonly achieved using precomputed
lighting techniques, with lightmap as the standard choice. To support GI for static objects in
dynamic lighting environments, multiple lightmaps at different lighting conditions need to be
precomputed, which incurs substantial storage and memory overhead.To overcome this limitation, we
propose Neural Dynamic GI (NDGI), a novel compression technique specifically designed for temporal
lightmap sets. Our method utilizes multi-dimensional feature maps and lightweight neural networks to
integrate the temporal information instead of storing multiple sets explicitly, which significantly
reduces the storage size of lightmaps. Additionally, we introduce a block compression (BC)
simulation strategy during the training process, which enables BC compression on the final generated
feature maps and further improves the compression ratio. To enable efficient real-time
decompression, we also integrate a virtual texturing (VT) system with our neural representation.
Compared with prior methods, our approach achieves high-quality dynamic GI while maintaining
remarkably low storage and memory requirements, with only modest real-time decompression overhead.
To facilitate further research in this direction, we will release our temporal lightmap dataset
precomputed in multiple scenes featuring diverse temporal variations.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/0441 - Neural Dynamic GI - Random-Access Neural Compression for Temporal Lightmaps in Dynamic Lighting Environments]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Jianhui, Zhou, Jian, Zhou, Zhi, Huang, Zhangjin, Li, Chao

