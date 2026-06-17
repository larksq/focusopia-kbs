---
doc_type: short
full_text: sources/2888 - FALCON - False-Negative Aware Learning of Contrastive Negatives in Vision-Language Alignment.md
---

# 2888. FALCON: False-Negative Aware Learning of Contrastive Negatives in Vision-Language Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** FALCON: False-Negative Aware Learning of Contrastive Negatives in Vision-Language Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_FALCON_False-Negative_Aware_Learning_of_Contrastive_Negatives_in_Vision-Language_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_FALCON_False-Negative_Aware_Learning_of_Contrastive_Negatives_in_Vision-Language_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

False negatives pose a critical challenge in vision-language pretraining (VLP) due to the
many-to-many correspondence between images and texts in large-scale datasets. These false negatives
introduce conflicting supervision signals that degrade the learned embedding space and diminish the
effectiveness of hard negative sampling. In this paper, we propose FALCON (False-negative Aware
Learning of COntrastive Negatives), a learning-based mini-batch construction strategy that
adaptively balances the trade-off between hard and false negatives during VLP. Rather than relying
on fixed heuristics, FALCON employs a negative mining scheduler that dynamically selects negative
samples of appropriate hardness for each anchor instance during mini-batch construction, guided by a
proxy for cross-modal alignment improvement. Experimental results demonstrate that FALCON
significantly improves performance across three vision-language learning frameworks (ALBEF, BLIP-2,
SigLIP-2) and a broad range of downstream tasks and evaluation settings, underscoring its
effectiveness and robustness in mitigating the impact of false negatives.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2888 - FALCON - False-Negative Aware Learning of Contrastive Negatives in Vision-Language Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Myunsoo, Shim, Seongwoong, Lee, Byung-Jun

