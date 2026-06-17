---
doc_type: short
full_text: sources/4010 - Enhancing Continual Learning of Vision-Language Models via Dynamic Prefix Weighting.md
---

# 4010. Enhancing Continual Learning of Vision-Language Models via Dynamic Prefix Weighting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Enhancing Continual Learning of Vision-Language Models via Dynamic Prefix Weighting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jang_Enhancing_Continual_Learning_of_Vision-Language_Models_via_Dynamic_Prefix_Weighting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jang_Enhancing_Continual_Learning_of_Vision-Language_Models_via_Dynamic_Prefix_Weighting_CVPR_2026_paper.pdf

## Abstract-backed summary

We investigate recently introduced domain-class incremental learning scenarios for vision-language
models (VLMs). Recent works address this challenge using parameter-efficient methods, such as
prefix-tuning or adapters, which facilitate model adaptation to downstream tasks by incorporating
task-specific information into input tokens through additive vectors. However, previous approaches
often normalize the weights of these vectors, disregarding the fact that different input tokens
require different degrees of adjustment. To overcome this issue, we propose Dynamic Prefix Weighting
(DPW), a framework that dynamically assigns weights to prefixes, complemented by adapters. DPW
consists of 1) a gating module that adjusts the weights of each prefix based on the importance of
the corresponding input token, and 2) a weighting mechanism that derives adapter output weights as a
residual of prefix-tuning weights, ensuring that adapters are utilized only when necessary.
Experimental results demonstrate that our method achieves state-of-the-art performance in
domain-class incremental learning scenarios for VLMs. The code is available at:
https://github.com/YonseiML/dpw.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/4010 - Enhancing Continual Learning of Vision-Language Models via Dynamic Prefix Weighting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jang, Hyeonseo, Kwon, Hyuk, Lee, Kibok

