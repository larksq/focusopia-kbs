---
doc_type: source
venue: CVPR 2026
paper_index: 3085
---

# 3085. TIACam: Text-Anchored Invariant Feature Learning with Auto-Augmentation for Camera-Robust Zero-Watermarking

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tanvir_TIACam_Text-Anchored_Invariant_Feature_Learning_with_Auto-Augmentation_for_Camera-Robust_Zero-Watermarking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tanvir_TIACam_Text-Anchored_Invariant_Feature_Learning_with_Auto-Augmentation_for_Camera-Robust_Zero-Watermarking_CVPR_2026_paper.pdf
- Authors: Tanvir, Abdullah, Dasgupta, Agnibh, Zhong, Xin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3085 - TIACam - Text-Anchored Invariant Feature Learning with Auto-Augmentation for Camera-Robust Zero-Watermarking]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/digital-image-forensics|Digital Image Forensics]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/watermarking|Watermarking]]

## Abstract

Camera recapture introduces complex optical degradations, such as perspective warping, illumination
shifts, and Moire interference, that remain challenging for deep watermarking systems. We present
TIACam, a text-anchored invariant feature learning framework with auto-augmentation for
camera-robust zero-watermarking. The method integrates three key innovations: (1) a learnable
auto-augmentor that discovers camera-like distortions through differentiable geometric, photometric,
and Moire operators; (2) a text-anchored invariant feature learner that enforces semantic
consistency via cross-modal adversarial alignment between image and text; and (3) a
zero-watermarking head that binds binary messages in the invariant feature space without modifying
image pixels. This unified formulation jointly optimizes invariance, semantic alignment, and
watermark recoverability. Extensive experiments on both synthetic and real-world camera captures
demonstrate that TIACam achieves state-of-the-art feature stability and watermark extraction
accuracy, establishing a principled bridge between multimodal invariance learning and physically
robust zero-watermarking.

