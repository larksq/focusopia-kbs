---
doc_type: short
full_text: sources/2748 - CAR-SAM - Cross-Attention Reconstruction for Post-Training Quantization of the Segment Anything Model.md
---

# 2748. CAR-SAM: Cross-Attention Reconstruction for Post-Training Quantization of the Segment Anything Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** CAR-SAM: Cross-Attention Reconstruction for Post-Training Quantization of the Segment Anything Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wen_CAR-SAM_Cross-Attention_Reconstruction_for_Post-Training_Quantization_of_the_Segment_Anything_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wen_CAR-SAM_Cross-Attention_Reconstruction_for_Post-Training_Quantization_of_the_Segment_Anything_CVPR_2026_paper.pdf

## Abstract-backed summary

Segment Anything Models (SAMs) are extensively used in computer vision for universal image
segmentation, but deploying them on resource-constrained devices is challenging due to their high
computational and memory demands. Post-Training Quantization (PTQ) is a widely used technique for
model compression and acceleration. However, existing PTQ methods fail to consider the
cross-attention architecture in the SAM decoder. This degradation primarily stems from the unique
challenges posed by SAMs: (1) Attention dissipation, where the attention information in the decoder,
which is crucial for representing segmentation masks, collapses into a diffuse and non-semantic form
under low-bit quantization; and (2) Reconstruction oscillation, where bidirectional coupling within
the two-way transformer introduces cross-branch error interference and destabilizes convergence. To
tackle these issues, we propose CAR-SAM, a unified quantization framework tailored for SAMs.
Firstly, to mitigate attention dissipation, we introduce MatMul-Aware Compensation (MAC) mechanism
that transfers activation-induced quantization errors from MatMul to preceding linear weights.
Secondly, to mitigate oscillation in decoder optimization, we develop a Joint Cross-Attention
Reconstruction (JCAR) strategy that jointly reconstructs coupled attention branches, suppressing
oscillatory behavior and promoting stable convergence. Extensive experiments show that CAR-SAM
robustly quantizes SAM models down to 4-bit precision, surpassing existing methods by 14.6% and 6.6%
mAP on SAM-B and SAM-L respectively.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/post-training-quantization|Post-Training Quantization]]

## Source note

- [[sources/2748 - CAR-SAM - Cross-Attention Reconstruction for Post-Training Quantization of the Segment Anything Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wen, Houji, Yu, Jiangyong, Yang, Dawei, Li, Jun

