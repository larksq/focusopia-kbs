---
doc_type: short
full_text: sources/0119 - GuardTrace-VL - Detecting Unsafe Multimodel Reasoning via Iterative Safety Supervision.md
---

# 0119. GuardTrace-VL: Detecting Unsafe Multimodel Reasoning via Iterative Safety Supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** GuardTrace-VL: Detecting Unsafe Multimodel Reasoning via Iterative Safety Supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_GuardTrace-VL_Detecting_Unsafe_Multimodel_Reasoning_via_Iterative_Safety_Supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_GuardTrace-VL_Detecting_Unsafe_Multimodel_Reasoning_via_Iterative_Safety_Supervision_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large reasoning models (MLRMs) are increasingly deployed for vision-language tasks that
produce explicit intermediate rationales. However, reasoning traces can contain unsafe content even
when the final answer is non-harmful, creating deployment risks. Existing multimodal safety guards
primarily evaluate only the input question and the final answer, neglecting the intermediate
reasoning process. This oversight allows undetected harm, such as biased inferences or
policy-violating use of visual context, to emerge during reasoning. We introduce GuardTrace-VL, a
vision-aware safety auditor that monitors the full Question-Thinking-Answer (QTA) pipeline via joint
image-text analysis, enabling detection of unsafe content as it emerges in the reasoning stage. To
support training and evaluation, we construct the GuardTrace dataset, which is generated through
diverse prompting strategies and refined via a MLRM- and human-based voting and verification
pipeline. Furthermore, we propose a three-stage progressive training scheme combined with the data
refinement process, enabling the model to learn nuanced and context-dependent safety preferences
according to different risk levels. On our proposed test set covering both in-domain and
out-of-domain scenarios, GuardTrace-VL model achieves an F1 score of 93.1% on unsafe reasoning
detection tasks, representing a 13.5% improvement in F1 score compared to the previous strongest
multimodal safety defense methods.The codes is available at
https://github.com/xiangyx2020/GuardTrace-VL.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-safety|Multimodal Safety]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0119 - GuardTrace-VL - Detecting Unsafe Multimodel Reasoning via Iterative Safety Supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiang, Yuxiao, Chen, Junchi, Jin, Zhenchao, Miao, Changtao, Yuan, Haojie, Chu, Qi, Gong, Tao, Yu, Nenghai

