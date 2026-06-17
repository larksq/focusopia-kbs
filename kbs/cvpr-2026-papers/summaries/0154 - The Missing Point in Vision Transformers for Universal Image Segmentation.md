---
doc_type: short
full_text: sources/0154 - The Missing Point in Vision Transformers for Universal Image Segmentation.md
---

# 0154. The Missing Point in Vision Transformers for Universal Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Missing Point in Vision Transformers for Universal Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shahabodini_The_Missing_Point_in_Vision_Transformers_for_Universal_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shahabodini_The_Missing_Point_in_Vision_Transformers_for_Universal_Image_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Image segmentation remains a challenging task in computer vision, demanding robust mask generation
and precise classification. Recent mask-based approaches yield high-quality masks by capturing
global context. However, accurately classifying these masks, especially in the presence of ambiguous
boundaries and imbalanced class distributions, remains an open challenge. In this work, we introduce
ViT-P, a novel two-stage segmentation framework that decouples mask generation from classification.
The first stage employs a proposal generator to produce class-agnostic mask proposals, while the
second stage utilizes a point-based classification model built on the Vision Transformer (ViT) to
refine predictions. ViT-P serves as a pre-training-free adapter, allowing the integration of various
pre-trained vision transformers without modifying their architecture, ensuring adaptability to dense
prediction tasks. Furthermore, we demonstrate that coarse and bounding box annotations can
effectively enhance classification without requiring additional training on fine annotation
datasets, reducing annotation costs while maintaining strong performance. Extensive experiments
across COCO, ADE20K, and Cityscapes datasets validate the effectiveness of ViT-P, achieving
state-of-the-art results with 54.0 PQ on ADE20K panoptic segmentation, 87.4 mIoU on Cityscapes
semantic segmentation, and 63.6 mIoU on ADE20K semantic segmentation.

## Key concepts

- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0154 - The Missing Point in Vision Transformers for Universal Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shahabodini, Sajjad, Mansoori, Mobina, Bayatmakou, Farnoush, Abouei, Jamshid, Plataniotis, Konstantinos, Mohammadi, Arash

