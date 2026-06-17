---
doc_type: short
full_text: sources/1689 - Learning 3D Shape Fidelity Metric from Real-world Distortions.md
---

# 1689. Learning 3D Shape Fidelity Metric from Real-world Distortions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning 3D Shape Fidelity Metric from Real-world Distortions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_Learning_3D_Shape_Fidelity_Metric_from_Real-world_Distortions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_Learning_3D_Shape_Fidelity_Metric_from_Real-world_Distortions_CVPR_2026_paper.pdf

## Abstract-backed summary

3D generation and reconstruction have become essential in many computer vision applications, where
the reconstructed or generated 3D shapes need to appear realistic to human perception. However,
traditional metrics like Chamfer Distance to compare two 3D shapes focus primarily on matching
accuracy of the shape geometry and fail to capture perceptual fidelity in the shape. While
frequency-based metrics attempt to analyze shape details in the spectral domain, they still do not
fully encapsulate the complexity of human perception. To address this gap, we propose a
human-aligned fidelity metric that leverages local shape connectivity through a local attention
mechanism to capture rich, detailed shape information. We also introduce the two-branch Real Shape
Fidelity (RSF) dataset, including a main subset and test-only subset. This dataset generates 3D mesh
distortions using real-world reconstruction and generation methods and annotated by hundreds of
human subjects. Our metric named Local-Connection-based Shape Evaluation (LoCaSE), utilizes a
PointNet-based backbone combined with Low-Rank Adaptation (LoRA)-style pretraining and finetuning to
reduce model bias, while maintaining translation, rotation, and scale invariance. Experiments
demonstrate that our approach achieves superior alignment with human perception compared to previous
metrics.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-reconstruction|3D Reconstruction]]

## Source note

- [[sources/1689 - Learning 3D Shape Fidelity Metric from Real-world Distortions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Xuelu, Luan, Tianyu, Zhu, Zixin, Sharma, Akshobhya, Nuney, Phani, Yuan, Junsong, Qiao, Chunming

