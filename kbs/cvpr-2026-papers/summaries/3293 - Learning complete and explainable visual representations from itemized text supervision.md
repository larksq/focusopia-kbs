---
doc_type: short
full_text: sources/3293 - Learning complete and explainable visual representations from itemized text supervision.md
---

# 3293. Learning complete and explainable visual representations from itemized text supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning complete and explainable visual representations from itemized text supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lyu_Learning_complete_and_explainable_visual_representations_from_itemized_text_supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lyu_Learning_complete_and_explainable_visual_representations_from_itemized_text_supervision_CVPR_2026_paper.pdf

## Abstract-backed summary

Training vision models with language supervision enables general and transferable representations.
However, many visual domains, especially non-object-centric domains such as medical imaging and
remote sensing, contain itemized text annotations: multiple text items describing distinct and
semantically independent findings within a single image. Such supervision differs from standard
multi-caption supervision, where captions are redundant or highly overlapping. Here, we introduce
ItemizedCLIP, a framework for learning complete and explainable visual representations from itemized
text supervision. ItemizedCLIP employs a cross-attention module to produce text item-conditioned
visual embeddings and a set of tailored objectives that jointly enforce item independence (distinct
regions for distinct items) and representation completeness (coverage of all items). Across four
domains with naturally itemized text supervision (brain MRI, head CT, chest CT, remote sensing) and
one additional synthetically itemized dataset, ItemizedCLIP achieves substantial improvements in
zero-shot performance and fine-grained interpretability over baselines. The resulting ItemizedCLIP
representations are semantically grounded, item-differentiable, complete, and visually
interpretable.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3293 - Learning complete and explainable visual representations from itemized text supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lyu, Yiwei, Zhao, Chenhui, Banerjee, Soumyanil, Liu, Shixuan, Rao, Akshay, Kondepudi, Akhil, Lee, Honglak, Hollon, Todd C.

