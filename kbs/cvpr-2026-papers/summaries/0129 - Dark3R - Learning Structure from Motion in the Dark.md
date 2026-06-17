---
doc_type: short
full_text: sources/0129 - Dark3R - Learning Structure from Motion in the Dark.md
---

# 0129. Dark3R: Learning Structure from Motion in the Dark

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dark3R: Learning Structure from Motion in the Dark
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Dark3R_Learning_Structure_from_Motion_in_the_Dark_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Dark3R_Learning_Structure_from_Motion_in_the_Dark_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce Dark3R, a framework for structure from motion in the dark that operates directly on raw
images with signal-to-noise ratios (SNRs) below -4 dB--a regime where conventional feature- and
learning-based methods break down. Our key insight is to adapt large-scale 3D foundation models to
extreme low-light conditions through a teacher-student distillation process, enabling robust feature
matching and camera pose estimation in low light. Dark3R requires no 3D supervision; it is trained
solely on noisy--clean raw image pairs, which can be either captured directly or synthesized using a
simple Poisson-Gaussian noise model applied to well-exposed raw images.To train and evaluate our
approach, we introduce a new, exposure-bracketed dataset that includes 42,000 multi-view raw images
with ground-truth 3D annotations, and we demonstrate that Dark3R achieves state-of-the-art structure
from motion in the low-SNR regime. Further, we demonstrate state-of-the-art novel view synthesis in
the dark using Dark3R's predicted poses and a coarse-to-fine radiance field optimization procedure.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/0129 - Dark3R - Learning Structure from Motion in the Dark]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Andrew Y., Malik, Anagh, Tedla, SaiKiran, Dai, Yutong, Qin, Yiqian, Salehe, Zach, Attal, Benjamin, Nousias, Sotiris, Kutulakos, Kiriakos N., Lindell, David B.

