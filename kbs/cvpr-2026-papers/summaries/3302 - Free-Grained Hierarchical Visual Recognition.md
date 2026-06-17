---
doc_type: short
full_text: sources/3302 - Free-Grained Hierarchical Visual Recognition.md
---

# 3302. Free-Grained Hierarchical Visual Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Free-Grained Hierarchical Visual Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Free-Grained_Hierarchical_Visual_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Free-Grained_Hierarchical_Visual_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Hierarchical image recognition aims to predict labels across a semantic taxonomy, typically assuming
fine-grained annotations for every image. However, real-world supervision may appear at any level: a
distant bird may only be labeled as "Bird", while a clear image allows "Bald eagle". To reflect this
reality, we introduce free-grained hierarchical recognition, where training labels can appear at any
level of a taxonomy, requiring consistent predictions under partial and mixed supervision. We
construct benchmark datasets with varying label granularity and show that existing hierarchical
methods degrade significantly in this setting. To address this, we propose simple yet effective
approaches that leverage 1) semantic guidance from vision-language models and 2) visual structure
through semi-supervised learning. Finally, we study free-grained inference, where the model
adaptively selects prediction depth, enabling reliable coarse predictions when fine-grained ones are
uncertain. Together, our task, datasets, and methods provide a practical step toward hierarchical
recognition in real-world scenarios.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3302 - Free-Grained Hierarchical Visual Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Seulki, Wang, Zilin, Yu, Stella X.

