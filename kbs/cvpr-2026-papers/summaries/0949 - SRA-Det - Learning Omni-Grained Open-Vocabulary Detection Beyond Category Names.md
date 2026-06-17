---
doc_type: short
full_text: sources/0949 - SRA-Det - Learning Omni-Grained Open-Vocabulary Detection Beyond Category Names.md
---

# 0949. SRA-Det: Learning Omni-Grained Open-Vocabulary Detection Beyond Category Names

**Source type:** CVPR 2026 accepted paper
**Paper title:** SRA-Det: Learning Omni-Grained Open-Vocabulary Detection Beyond Category Names
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_SRA-Det_Learning_Omni-Grained_Open-Vocabulary_Detection_Beyond_Category_Names_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_SRA-Det_Learning_Omni-Grained_Open-Vocabulary_Detection_Beyond_Category_Names_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary object detection (OVD) aims to detect objects described by arbitrary text, but most
existing methods operate at a coarse category level and struggle with fine-grained,
attribute-sensitive queries. We address this from both model and data perspectives. We propose a
Semantic-Retrieval-Augmented Detector (SRA-Det) that uses an attention-based module to retrieve
multiple semantic facets from token-level text features, and a soft-min matching rule that behaves
like a differentiable logical AND over these facets, ensuring that all key attributes are satisfied.
In parallel, we introduce an automatic attribute-augmented data pipeline that uses an LLM to
generate category-specific visual attributes and a dual CLIP-based similarity check to verify them
at the instance level. With a Swin-T backbone, our approach achieves 54.9 mAP in the zero-shot
setting on FG-OVD and 40.4 AP on LVIS, establishing strong fine-grained and general OVD performance.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/0949 - SRA-Det - Learning Omni-Grained Open-Vocabulary Detection Beyond Category Names]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Li, Cai, Boyu, Liu, Wei, Wang, Yan, Yuan, Chunfeng, Li, Bing, Hu, Weiming

