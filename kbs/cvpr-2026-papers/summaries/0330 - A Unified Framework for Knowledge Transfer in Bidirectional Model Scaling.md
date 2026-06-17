---
doc_type: short
full_text: sources/0330 - A Unified Framework for Knowledge Transfer in Bidirectional Model Scaling.md
---

# 0330. A Unified Framework for Knowledge Transfer in Bidirectional Model Scaling

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Unified Framework for Knowledge Transfer in Bidirectional Model Scaling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_A_Unified_Framework_for_Knowledge_Transfer_in_Bidirectional_Model_Scaling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_A_Unified_Framework_for_Knowledge_Transfer_in_Bidirectional_Model_Scaling_CVPR_2026_paper.pdf

## Abstract-backed summary

Transferring pre-trained knowledge from a source model to a target model of a different
architectural size is a key challenge for flexible and efficient model scaling. However, current
parameter-space methods treat Small-to-Large (S2L) and Large-to-Small (L2S) scaling as separate,
incompatible problems, focusing on parameter synthesis and selection, respectively.This fragmented
perspective has resulted in specialized tools, hindering a unified, bidirectional framework.In this
paper, we propose BoT (Bidirectional knowledge Transfer), the first size-agnostic framework to unify
S2L and L2S scaling.Our core insight is to treat model weights as continuous signals, where models
of different sizes represent distinct discretizations of the transferable knowledge.This
multi-resolution perspective directly casts S2L and L2S scaling as the signal processing operations
of upsampling and downsampling, naturally leading to the adoption of the Discrete Wavelet Transform
(DWT) and its Inverse (IDWT).BoT leverages the recursive nature of wavelets, using the decomposition
level as a dynamic scaling factor to bridge disparate model sizes in a parameter-free and
computationally efficient manner. Extensive experiments on DeiT, BERT, and GPT demonstrate
significant pre-training FLOPs savings (up to 67.1% for S2L, 52.8% for L2S) and state-of-the-art
performance on benchmarks like GLUE and SQuAD.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]

## Source note

- [[sources/0330 - A Unified Framework for Knowledge Transfer in Bidirectional Model Scaling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shen, Jianlu, Feng, Fu, Xu, Jiaze, Xie, Yucheng, Lv, Jiaqi, Geng, Xin

