---
doc_type: short
full_text: sources/0116 - SAM 3D Body - Robust Full-Body Human Mesh Recovery.md
---

# 0116. SAM 3D Body: Robust Full-Body Human Mesh Recovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAM 3D Body: Robust Full-Body Human Mesh Recovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_SAM_3D_Body_Robust_Full-Body_Human_Mesh_Recovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_SAM_3D_Body_Robust_Full-Body_Human_Mesh_Recovery_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce SAM 3D Body (3DB), a promptable model for single-image full-body 3D human mesh recovery
(HMR) that demonstrates state-of-the-art performance, with strong generalization and consistent
accuracy in diverse in-the-wild conditions. 3DB estimates the human pose of the body, feet, and
hands. It is the first model to use a new parametric mesh representation, Momentum Human Rig (MHR),
which decouples skeletal pose and body shape. 3DB employs an encoder-decoder architecture and
supports auxiliary prompts, including 2D keypoints and masks, enabling user-guided inference similar
to the SAM family of models. We derive high-quality annotations from a multi-stage annotation
pipeline that uses various combinations of manual keypoint annotation, differentiable optimization,
multi-view geometry, and dense keypoint detection. Our data engine efficiently selects and processes
data to ensure data diversity, collecting unusual poses and rare imaging conditions. We present a
new evaluation dataset organized by pose and appearance categories, enabling nuanced analysis of
model behavior. Our experiments demonstrate superior generalization and substantial improvements
over prior methods in both qualitative user preference studies and traditional quantitative
analysis. Both 3DB and MHR are open-source.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-mesh-recovery|Human Mesh Recovery]]
- [[concepts/multiview-geometry|Multiview Geometry]]

## Source note

- [[sources/0116 - SAM 3D Body - Robust Full-Body Human Mesh Recovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Xitong, Kukreja, Devansh, Pinkus, Don, Fan, Taosha, Park, Jinhyung, Shin, Soyong, Cao, Jinkun, Liu, Jia-Wei, Ugrinovic, Nicolás, Sagar, Anushka, Malik, Jitendra, Feiszli, Matt, Dollár, Piotr, Kitani, Kris

