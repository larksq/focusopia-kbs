---
doc_type: short
full_text: sources/1142 - Seeing Depth Through Frequency and Motion - A Progressive Training Paradigm for Monocular Depth Estimation.md
---

# 1142. Seeing Depth Through Frequency and Motion: A Progressive Training Paradigm for Monocular Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seeing Depth Through Frequency and Motion: A Progressive Training Paradigm for Monocular Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Seeing_Depth_Through_Frequency_and_Motion_A_Progressive_Training_Paradigm_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Seeing_Depth_Through_Frequency_and_Motion_A_Progressive_Training_Paradigm_CVPR_2026_paper.pdf

## Abstract-backed summary

Self-supervised monocular depth estimation has achieved remarkable progress in recent years, yet
frequency aliasing and the lack of fine-grained cross-frame motion modeling still lead to blurred
depth boundaries and suboptimal camera motion estimation.To address these challenges, we propose a
progressive self-supervised framework that integrates a Frequency-Guided Depth Network (FGDepth) and
a PoseQuery Network (PQNet). FGDepth incorporates a plug-and-play Frequency-Guided Sampling module
that explicitly enhances high-frequency details and suppresses aliasing artifacts, producing depth
maps with sharper boundaries. PQNet employs channel-aligned attention to model fine-grained
cross-frame motion features, enabling more accurate and robust camera motion estimation.
Furthermore, we design a progressive three-stage decoupled training strategy that effectively
leverages the complementarity between depth and pose estimation, further improving overall
performance.Extensive experiments on the KITTI benchmark demonstrate state-of-the-art performance,
achieving a 4.1% reduction in Sq Rel over strong baselines, and our method also exhibits excellent
cross-dataset generalization on Make3D. Ablation studies further validate the effectiveness of each
proposed component.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1142 - Seeing Depth Through Frequency and Motion - A Progressive Training Paradigm for Monocular Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Ke, Song, Bolin, Liu, Hongbo

