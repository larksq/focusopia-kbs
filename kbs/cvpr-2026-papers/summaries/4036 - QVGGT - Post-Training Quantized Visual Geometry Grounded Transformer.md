---
doc_type: short
full_text: sources/4036 - QVGGT - Post-Training Quantized Visual Geometry Grounded Transformer.md
---

# 4036. QVGGT: Post-Training Quantized Visual Geometry Grounded Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** QVGGT: Post-Training Quantized Visual Geometry Grounded Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_QVGGT_Post-Training_Quantized_Visual_Geometry_Grounded_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_QVGGT_Post-Training_Quantized_Visual_Geometry_Grounded_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating 3D attributes directly from images has advanced rapidly with the Visual Geometry Grounded
Transformer (VGGT), which predicts camera parameters, depth maps, and point clouds in a single
forward pass. However, its 1.2B-parameter scale severely limits deployment on resource-constrained
platforms such as UAVs and mobile AR devices. To address this limitation, we introduce QVGGT, a
tailored quantization framework designed to compress VGGT. Our approach starts from the observation
that transformer blocks within VGGT exhibit heterogeneous sensitivity to quantization. We thus
analyze per-block quantization sensitivity and propose a selective mixed-precision strategy that
allocates higher precision to the most fragile transformer blocks. To address the amplification of
quantization error caused by high-variance camera and register tokens, we further introduce token
filtering with camera information compensation, which removes these outliers from activation
calibration and restores their geometric cues using a PCA-derived global compensation token.
Finally, we develop a task-aware scale search mechanism that evaluates candidate quantization scales
not only through layer reconstruction but also through multi-head supervision and cross-head
geometric consistency among camera poses, depth maps, and point maps.Extensive experiments on
multiple geometry perception benchmarks demonstrate that QVGGT achieves near-lossless W4A16
quantization, preserving the accuracy of all 3D prediction heads while delivering 3 4.9xmemory
reduction and up to 2.8x real hardware speedup over FP32.Our approach makes high-fidelity 3D
perception feasible on edge devices, enabling practical deployment of feed-forward 3D reconstruction
models in real-world constrained environments.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/image-editing|Image Editing]]

## Source note

- [[sources/4036 - QVGGT - Post-Training Quantized Visual Geometry Grounded Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Zhizhen, Wang, Hesong, Wang, Huan

