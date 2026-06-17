---
doc_type: short
full_text: sources/3475 - Hierarchical Point-Patch Fusion with Adaptive Patch Codebook for 3D Shape Anomaly Detection.md
---

# 3475. Hierarchical Point-Patch Fusion with Adaptive Patch Codebook for 3D Shape Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hierarchical Point-Patch Fusion with Adaptive Patch Codebook for 3D Shape Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_Hierarchical_Point-Patch_Fusion_with_Adaptive_Patch_Codebook_for_3D_Shape_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_Hierarchical_Point-Patch_Fusion_with_Adaptive_Patch_Codebook_for_3D_Shape_CVPR_2026_paper.pdf

## Abstract-backed summary

3D shape anomaly detection is a crucial task for industrial inspection and geometric analysis.
Existing deep learning approaches typically learn representations of normal shapes and identify
anomalies via out-of-distribution feature detection or decoder-based reconstruction. They often fail
to generalize across diverse anomaly types and scales, such as global geometric errors (e.g., planar
shifts, angle misalignments), and are sensitive to noisy or incomplete local points during training.
To address these limitations, we propose a hierarchical point-patch anomaly scoring network that
jointly models regional part features and local point features for robust anomaly reasoning. An
adaptive patchification module integrates self-supervised decomposition to capture complex
structural deviations. Beyond evaluations on public benchmarks (Anomaly-ShapeNet and Real3D-AD), we
release an industrial test set with real CAD models exhibiting planar, angular, and structural
defects. Experiments on public and industrial datasets show superior AUC-ROC and AUC-PR performance,
including over 40% point-level improvement on the new industrial anomaly type and average
object-level gains of 7% on Real3D-AD and 4% on Anomaly-ShapeNet, demonstrating strong robustness
and generalization.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]
- [[concepts/zero-shot-anomaly-detection|Zero-Shot Anomaly Detection]]

## Source note

- [[sources/3475 - Hierarchical Point-Patch Fusion with Adaptive Patch Codebook for 3D Shape Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Xueyang, Li, Zizhao, Lan, Tian, Gong, Dong, Khoshelham, Kourosh, Nan, Liangliang

