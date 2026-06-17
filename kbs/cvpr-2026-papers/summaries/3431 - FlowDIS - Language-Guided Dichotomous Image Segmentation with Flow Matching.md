---
doc_type: short
full_text: sources/3431 - FlowDIS - Language-Guided Dichotomous Image Segmentation with Flow Matching.md
---

# 3431. FlowDIS: Language-Guided Dichotomous Image Segmentation with Flow Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlowDIS: Language-Guided Dichotomous Image Segmentation with Flow Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sargsyan_FlowDIS_Language-Guided_Dichotomous_Image_Segmentation_with_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sargsyan_FlowDIS_Language-Guided_Dichotomous_Image_Segmentation_with_Flow_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate image segmentation is essential for modern computer vision applications such as image
editing, autonomous driving, and medical image analysis. In recent years, Dichotomous Image
Segmentation (DIS) has become a standard task for training and evaluating highly accurate
segmentation models. Existing DIS approaches often fail to preserve fine-grained details or fully
capture the semantic structure of the foreground. To address these challenges, we present FlowDIS, a
novel dichotomous image segmentation method built on the flow matching framework, which learns a
time-dependent vector field to transport the image distribution to the corresponding mask
distribution, optionally conditioned on a text prompt. Moreover, with our Position-Aware Instance
Pairing (PAIP) training strategy, FlowDIS offers strong controllability through text prompts,
enabling precise, pixel-level object segmentation. Extensive experiments demonstrate that our method
significantly outperforms state-of-the-art approaches both with and without language guidance.
Compared with the best prior DIS method, FlowDIS achieves a 5.5% higher F_beta^omega measure and 43%
lower MAE (M) on the DIS-TE test set. The code is available at:
https://github.com/Picsart-AI-Research/FlowDIS.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3431 - FlowDIS - Language-Guided Dichotomous Image Segmentation with Flow Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sargsyan, Andranik, Navasardyan, Shant

