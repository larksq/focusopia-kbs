---
doc_type: short
full_text: sources/1721 - MARIS - Marine Open-Vocabulary Instance Segmentation.md
---

# 1721. MARIS: Marine Open-Vocabulary Instance Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MARIS: Marine Open-Vocabulary Instance Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MARIS_Marine_Open-Vocabulary_Instance_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MARIS_Marine_Open-Vocabulary_Instance_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Most existing underwater instance segmentation approaches are constrained by close-vocabulary
prediction, limiting their ability to recognize novel marine categories. To support evaluation, we
introduce **MARIS** (_Marine Open-Vocabulary Instance Segmentation_), the first large-scale
fine-grained benchmark for underwater Open-Vocabulary (OV) Instance segmentation (UOVIS), featuring
a limited set of seen categories and diverse unseen categories. Although OV instance segmentation
has shown promise on natural images, our analysis reveals that transfer to underwater scenes suffers
from severe visual degradation (e.g., color attenuation) and semantic misalignment caused by lack
underwater class definitions. To address these issues, we propose a unified framework with two
complementary components. The Geometric Prior Enhancement Module (**GPEM**) leverages stable
part-level and structural cues to maintain object consistency under degraded visual conditions. The
Semantic Alignment Injection Mechanism (**SAIM**) enriches language embeddings with domain-specific
priors, mitigating semantic ambiguity and improving recognition of unseen categories. Experiments
show that our framework consistently outperforms existing OV baselines both In-Domain and
Cross-Domain setting on MARIS, establishing a strong foundation for future underwater perception
research. The code of this paper can be found in Github.

## Key concepts

- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1721 - MARIS - Marine Open-Vocabulary Instance Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Bingyu, Wang, Feiyu, Zhang, Da, Zhao, Zhiyuan, Gao, Junyu, Li, Xuelong

