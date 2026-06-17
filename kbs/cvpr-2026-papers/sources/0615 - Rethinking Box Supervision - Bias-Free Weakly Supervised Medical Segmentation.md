---
doc_type: source
venue: CVPR 2026
paper_index: 615
---

# 0615. Rethinking Box Supervision: Bias-Free Weakly Supervised Medical Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_Rethinking_Box_Supervision_Bias-Free_Weakly_Supervised_Medical_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_Rethinking_Box_Supervision_Bias-Free_Weakly_Supervised_Medical_Segmentation_CVPR_2026_paper.pdf
- Authors: Wei, Jun, Huang, Hui
- Local PDF: not downloaded

## Linked summary

- [[summaries/0615 - Rethinking Box Supervision - Bias-Free Weakly Supervised Medical Segmentation]]

## Concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Pixel-level annotations for medical image segmentation are costly and labor-intensive, often
requiring expert knowledge. Bounding box labels provide a more scalable alternative but introduce
strong box-shaped bias that hampers segmentation quality. We propose WeakMed, a general-purpose
weakly supervised segmentation framework that removes the dependence on pixel-level masks while
overcoming the structural limitations of box supervision. WeakMed introduces two lightweight,
plug-and-play training components: (1) a Mask-to-Box transformation that aligns predicted masks with
box annotations to reduce label mismatch and box-induced bias, and (2) a Scale Consistency loss that
enforces multi-scale self-supervision to address the ambiguity and instability of weak labels. Both
modules are used only during training and impose no inference overhead. Across 9 segmentation tasks,
9 datasets, and 6 imaging modalities, WeakMed consistently surpasses existing weakly supervised
methods and achieves performance competitive with fully supervised baselines. These results
demonstrate its practicality as a low-cost yet high-quality solution for medical image segmentation.

