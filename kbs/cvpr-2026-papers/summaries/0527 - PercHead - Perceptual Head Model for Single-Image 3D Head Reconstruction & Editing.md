---
doc_type: short
full_text: sources/0527 - PercHead - Perceptual Head Model for Single-Image 3D Head Reconstruction & Editing.md
---

# 0527. PercHead: Perceptual Head Model for Single-Image 3D Head Reconstruction & Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** PercHead: Perceptual Head Model for Single-Image 3D Head Reconstruction & Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Oroz_PercHead_Perceptual_Head_Model_for_Single-Image_3D_Head_Reconstruction__CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Oroz_PercHead_Perceptual_Head_Model_for_Single-Image_3D_Head_Reconstruction__CVPR_2026_paper.pdf

## Abstract-backed summary

We present PercHead, a model for single-image 3D head reconstruction and disentangled 3D editing -
two tasks that are inherently challenging due to ambiguity in plausible explanations for the same
input. At the heart of our approach lies our novel perceptual loss based on DINOv2 and SAM 2.1.
Unlike widely-adopted low-level losses like LPIPS, SSIM or L1, we rely on deep visual understanding
of images and the resulting generalized supervision signals. We show that our new loss can be a
drop-in replacement for standard losses and used to improve visual quality in high-frequency areas.
We base our model architecture on Vision Transformers (ViTs), allowing us to decouple the 3D
representation from the 2D input. We train our method on multi-view images for view-consistency and
in-the-wild images for strong transferability to new environments. Our model achieves
state-of-the-art performance in novel-view synthesis and, furthermore, exhibits exceptional
robustness to extreme viewing angles. We also extend our base model to disentangled 3D editing by
swapping the encoder and fine-tuning the network. A segmentation map controls geometry and either a
text prompt or a reference image specifies appearance. We highlight the intuitive and powerful 3D
editing capabilities through an interactive GUI.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0527 - PercHead - Perceptual Head Model for Single-Image 3D Head Reconstruction & Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Oroz, Antonio, Nießner, Matthias, Kirschstein, Tobias

