---
doc_type: short
full_text: sources/0659 - A Closed-Form Solution for Debiasing Vision-Language Models with Utility Guarantees Across Modalities and Tasks.md
---

# 0659. A Closed-Form Solution for Debiasing Vision-Language Models with Utility Guarantees Across Modalities and Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Closed-Form Solution for Debiasing Vision-Language Models with Utility Guarantees Across Modalities and Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lian_A_Closed-Form_Solution_for_Debiasing_Vision-Language_Models_with_Utility_Guarantees_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lian_A_Closed-Form_Solution_for_Debiasing_Vision-Language_Models_with_Utility_Guarantees_CVPR_2026_paper.pdf

## Abstract-backed summary

While Vision-Language Models (VLMs) have achieved remarkable performance across diverse downstream
tasks, recent studies have shown that they can inherit social biases from the training data and
further propagate them into downstream applications. To address this issue, various debiasing
approaches have been proposed, yet most of them aim to improve fairness without having a theoretical
guarantee that the utility of the model is preserved. In this paper, we introduce a debiasing method
that yields a closed-form solution in the cross-modal space, achieving Pareto-optimal fairness with
bounded utility losses. Our method is training-free, requires no annotated data, and can jointly
debias both visual and textual modalities across downstream tasks. Extensive experiments show that
our method outperforms existing methods in debiasing VLMs across diverse fairness metrics and
datasets for both group and intersectional fairness in downstream tasks such as zero-shot image
classification, text-to-image retrieval, and text-to-image generation while preserving task
performance. Code will be made available upon acceptance.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0659 - A Closed-Form Solution for Debiasing Vision-Language Models with Utility Guarantees Across Modalities and Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lian, Tangzheng, Hu, Guanyu, Ren, Yijing, Kollias, Dimitrios, Celiktutan, Oya

