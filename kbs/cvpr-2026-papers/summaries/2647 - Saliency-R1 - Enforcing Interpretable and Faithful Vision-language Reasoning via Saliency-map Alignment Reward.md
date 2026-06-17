---
doc_type: short
full_text: sources/2647 - Saliency-R1 - Enforcing Interpretable and Faithful Vision-language Reasoning via Saliency-map Alignment Reward.md
---

# 2647. Saliency-R1: Enforcing Interpretable and Faithful Vision-language Reasoning via Saliency-map Alignment Reward

**Source type:** CVPR 2026 accepted paper
**Paper title:** Saliency-R1: Enforcing Interpretable and Faithful Vision-language Reasoning via Saliency-map Alignment Reward
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gong_Saliency-R1_Enforcing_Interpretable_and_Faithful_Vision-language_Reasoning_via_Saliency-map_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gong_Saliency-R1_Enforcing_Interpretable_and_Faithful_Vision-language_Reasoning_via_Saliency-map_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) have achieved remarkable success across diverse tasks. However,
concerns about their trustworthiness persist, particularly regarding tendencies to lean more on
textual cues than visual evidence and the risk of producing ungrounded or fabricated responses. To
address these issues, we propose Saliency-R1, a framework for improving the interpretability and
faithfulness of VLMs reasoning. Specifically, we introduce a novel saliency map technique that
efficiently highlights critical image regions contributing to generated tokens without additional
computational overhead. This can further be extended to trace how visual information flows through
the reasoning process to the final answers, revealing the alignment between the thinking process and
the visual context. We use the overlap between the saliency maps and human-annotated bounding boxes
as the reward function, and apply Group Relative Policy Optimization (GRPO) to align the salient
parts and critical regions, encouraging models to focus on relevant areas when conduct reasoning.
Experiments show Saliency-R1 improves reasoning faithfulness, interpretability, and overall task
performance.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2647 - Saliency-R1 - Enforcing Interpretable and Faithful Vision-language Reasoning via Saliency-map Alignment Reward]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gong, Shizhan, Hu, Minda, Zhang, Qiyuan, Ma, Chen, Dou, Qi

