---
doc_type: short
full_text: sources/3405 - Modeling the Visual Ambiguity of Human Sketches.md
---

# 3405. Modeling the Visual Ambiguity of Human Sketches

**Source type:** CVPR 2026 accepted paper
**Paper title:** Modeling the Visual Ambiguity of Human Sketches
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Modeling_the_Visual_Ambiguity_of_Human_Sketches_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Modeling_the_Visual_Ambiguity_of_Human_Sketches_CVPR_2026_paper.pdf

## Abstract-backed summary

Human sketches provide a compact and expressive form of visual communication, but their sparse
structural cues, while capturing essential object structures, introduce ambiguity because a single
sketch can correspond to multiple plausible images, making cross-domain alignment uncertain and
unstable. Such ambiguity fundamentally limits sketch-based vision tasks that rely on precise
sketch--image correspondence. To address this challenge, we introduce AmbiScore, a metric that
quantifies the ambiguity of sketch-image pairs, and use Zero-Shot Sketch-Based Image Retrieval
(ZS-SBIR) as a testbed to reveal how ambiguous supervision leads to performance collapse in existing
methods. We further propose DisAmb (Disentangling Ambiguity), a framework that explicitly models and
mitigates ambiguity through two components: (1) Elastic Matching, which adaptively adjusts
supervision strength using AmbiScore, and (2) Purified Matching, which employs ambiguity-agnostic
masks to disentangle structure and appearance via shape jigsaw and texture swapping. DisAmb
establishes new benchmarks under high ambiguity and provides a robust, transferable supervisory
signal for downstream sketch-guided tasks.

## Key concepts

- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/3405 - Modeling the Visual Ambiguity of Human Sketches]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Yang, Ni, Ping, Wang, Jin, Jia, Senyun, Yan, Jingdan, Huang, Kaixiang, Lu, Guodong, Yang, Jingru, He, Shengfeng

