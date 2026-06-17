---
doc_type: source
venue: CVPR 2026
paper_index: 1353
---

# 1353. Differences That Matter: Auditing Models for Capability Gap Discovery and Rectification

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Differences_That_Matter_Auditing_Models_for_Capability_Gap_Discovery_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Differences_That_Matter_Auditing_Models_for_Capability_Gap_Discovery_and_CVPR_2026_paper.pdf
- Authors: Liu, Qihao, Mao, Chengzhi, Liu, Yaojie, Yuille, Alan, Chu, Wen-Sheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/1353 - Differences That Matter - Auditing Models for Capability Gap Discovery and Rectification]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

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

