---
doc_type: short
full_text: sources/1353 - Differences That Matter - Auditing Models for Capability Gap Discovery and Rectification.md
---

# 1353. Differences That Matter: Auditing Models for Capability Gap Discovery and Rectification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Differences That Matter: Auditing Models for Capability Gap Discovery and Rectification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Differences_That_Matter_Auditing_Models_for_Capability_Gap_Discovery_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Differences_That_Matter_Auditing_Models_for_Capability_Gap_Discovery_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Conventional evaluation methods for multimodal LLMs (MLLMs) lack interpretability and are often
insufficient to fully disclose significant capability gaps across models. To address this, we
introduce AuditDM, an automated framework that actively discovers and rectifies MLLM failure modes
by auditing their divergence. AuditDM fine-tunes an MLLM as an auditor via reinforcement learning to
generate challenging questions and counterfactual images that maximize disagreement among target
models. Once trained, the auditor uncovers diverse, interpretable exemplars that reveal model
weaknesses and serve as annotation-free data for rectification. When applied to SoTA models like
Gemma-3 and PaliGemma-2, AuditDM discovers more than 20 distinct failure types. Fine-tuning on these
discoveries consistently improves all models across 16 benchmarks, and enables a 3B model to surpass
its 28B counterpart. Our results suggest that as data scaling hits diminishing returns, targeted
model auditing offers an effective path to model diagnosis and improvement.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1353 - Differences That Matter - Auditing Models for Capability Gap Discovery and Rectification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Qihao, Mao, Chengzhi, Liu, Yaojie, Yuille, Alan, Chu, Wen-Sheng

