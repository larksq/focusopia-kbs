---
doc_type: short
full_text: sources/3000 - INSID3 - Training-Free In-Context Segmentation with DINOv3.md
---

# 3000. INSID3: Training-Free In-Context Segmentation with DINOv3

**Source type:** CVPR 2026 accepted paper
**Paper title:** INSID3: Training-Free In-Context Segmentation with DINOv3
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cuttano_INSID3_Training-Free_In-Context_Segmentation_with_DINOv3_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cuttano_INSID3_Training-Free_In-Context_Segmentation_with_DINOv3_CVPR_2026_paper.pdf

## Abstract-backed summary

In-context segmentation (ICS) aims to segment arbitrary concepts, e.g., objects, parts, or
personalized instances, given one annotated visual examples. Existing work relies on (i) fine-tuning
vision foundation models (VFMs), which improves in-domain results but harms generalization, or (ii)
combines multiple frozen VFMs, which preserves generalization but yields architectural complexity
and fixed segmentation granularities. We revisit ICS from a minimalist perspective and ask: Can a
single self-supervised backbone support both semantic matching and segmentation, without any
supervision or auxiliary models? We show that scaled-up dense self-supervised features from DINOv3
exhibit strong spatial structure and semantic correspondence. We introduce INSID3, a training-free
approach that segments concepts at varying granularities only from frozen DINOv3 features, given an
in-context example. INSID3 achieves state-of-the-art results across one-shot semantic, part, and
personalized segmentation, outperforming previous work by +7.5 % mIoU, while using 3x fewer
parameters and without any mask or category-level supervision.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3000 - INSID3 - Training-Free In-Context Segmentation with DINOv3]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cuttano, Claudia, Trivigno, Gabriele, Reich, Christoph, Cremers, Daniel, Masone, Carlo, Roth, Stefan

