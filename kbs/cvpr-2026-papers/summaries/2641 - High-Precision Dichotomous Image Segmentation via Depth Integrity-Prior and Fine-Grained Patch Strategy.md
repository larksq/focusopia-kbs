---
doc_type: short
full_text: sources/2641 - High-Precision Dichotomous Image Segmentation via Depth Integrity-Prior and Fine-Grained Patch Strategy.md
---

# 2641. High-Precision Dichotomous Image Segmentation via Depth Integrity-Prior and Fine-Grained Patch Strategy

**Source type:** CVPR 2026 accepted paper
**Paper title:** High-Precision Dichotomous Image Segmentation via Depth Integrity-Prior and Fine-Grained Patch Strategy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_High-Precision_Dichotomous_Image_Segmentation_via_Depth_Integrity-Prior_and_Fine-Grained_Patch_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_High-Precision_Dichotomous_Image_Segmentation_via_Depth_Integrity-Prior_and_Fine-Grained_Patch_CVPR_2026_paper.pdf

## Abstract-backed summary

High-precision dichotomous image segmentation (DIS) is a task of extracting fine-grained objects
from high-resolution images.Existing methods trade efficiency for accuracy: non-diffusion methods
are fast but suffer from weak semantics and unstable spatial priors, causing false detections;
diffusion-based methods offer high accuracy via strong generative priors but are computationally
expensive.In depth maps, a complete object appears as a low variance region with a smooth interior
and sharp boundaries, whereas the background exhibits a chaotic, high variance pattern due to
disconnected surfaces at varying depths. We refer to this as the depth integrity-prior.Inspired by
this, and noting that DIS currently lacks depth maps, we leverage pseudo-depth information from
monocular depth estimation models to obtain essential semantic understanding, thereby rapidly
revealing spatial differences across target objects and the background.To exploit this prior, we
propose the Prior-guided Depth Fusion Network (PDFNet), which fuses RGB and pseudo-depth features
for depth-aware structure perception. We further introduce a novel depth integrity-prior loss to
enforce depth consistency in segmentation and a fine-grained enhancement module with adaptive patch
selection to sharpen boundaries.Notably, PDFNet with DAM-v2 achieves SOTA (F^ max _b 0.915 on DIS-VD
and 0.915 on DIS-TE) using less than half the params of diffusion-based methods.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2641 - High-Precision Dichotomous Image Segmentation via Depth Integrity-Prior and Fine-Grained Patch Strategy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Xianjie, Fu, Keren, Zhao, Qijun

