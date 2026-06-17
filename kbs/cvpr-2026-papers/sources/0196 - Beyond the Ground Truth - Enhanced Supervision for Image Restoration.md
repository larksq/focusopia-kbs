---
doc_type: source
venue: CVPR 2026
paper_index: 196
---

# 0196. Beyond the Ground Truth: Enhanced Supervision for Image Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ryou_Beyond_the_Ground_Truth_Enhanced_Supervision_for_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ryou_Beyond_the_Ground_Truth_Enhanced_Supervision_for_Image_Restoration_CVPR_2026_paper.pdf
- Authors: Ryou, Donghun, Ha, Inju, Chu, Sanghyeok, Han, Bohyung
- Local PDF: not downloaded

## Linked summary

- [[summaries/0196 - Beyond the Ground Truth - Enhanced Supervision for Image Restoration]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

Deep learning-based image restoration has achieved significant success. However, when addressing
real-world degradations, model performance is limited by the quality of ground-truth images in
datasets due to practical constraints in data acquisition. To address this limitation, we propose a
novel framework that enhances existing ground truth images to provide higher-quality supervision for
real-world restoration. Our framework generates perceptually enhanced ground truth images using
super-resolution by incorporating adaptive frequency masks, which are learned by a conditional
frequency mask generator. These masks guide the optimal fusion of frequency components from the
original ground truth and its super-resolved variants, yielding enhanced ground truth images. This
frequency-domain mixup preserves the semantic consistency of the original content while selectively
enriching perceptual details, preventing hallucinated artifacts that could compromise fidelity. The
enhanced ground truth images are used to train a lightweight output refinement network that can be
seamlessly integrated with existing restoration models. Extensive experiments demonstrate that our
approach improves the quality of restored images. We further validate the effectiveness of both
supervision enhancement and output refinement through user studies.

