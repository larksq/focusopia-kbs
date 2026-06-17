---
doc_type: short
full_text: sources/1424 - TAR - Token-Aware Refinement for Fine-grained Generalized Category Discovery.md
---

# 1424. TAR: Token-Aware Refinement for Fine-grained Generalized Category Discovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** TAR: Token-Aware Refinement for Fine-grained Generalized Category Discovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_TAR_Token-Aware_Refinement_for_Fine-grained_Generalized_Category_Discovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_TAR_Token-Aware_Refinement_for_Fine-grained_Generalized_Category_Discovery_CVPR_2026_paper.pdf

## Abstract-backed summary

For an unlabeled dataset containing both known and unknown categories, Generalized Category
Discovery (GCD) aims to classify known categories while discovering unknown ones. Although existing
methods achieve promising results on coarse-grained datasets, they struggle in fine-grained
scenarios. We observe that attention artifacts where attention maps exhibit abnormally high
responses on a few tokens--significantly interfere with fine-grained GCD by causing the model to
overemphasize global semantics and overlook discriminative local cues. To address this issue, we
propose the Token-Aware Refinement (TAR) framework, a plug-and-play module that mitigates attention
artifacts and enhances local information. Unlike conventional approaches that rely solely on the
first token for classification, TAR leverages the entire token sequence to better capture
fine-grained details. Extensive experiments demonstrate that TAR consistently improves performance
across multiple benchmarks. Our code is available at https://github.com/VectorYangYiStar/TAR.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/generalized-category-discovery|Generalized Category Discovery]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/1424 - TAR - Token-Aware Refinement for Fine-grained Generalized Category Discovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Xingyu, Zhang, Yu, Mi, Siya, Wei, Xiu-Shen

