---
doc_type: short
full_text: sources/0396 - FedMPT - Federated Multi-Label Prompt Tuning of Vision-Language Models.md
---

# 0396. FedMPT: Federated Multi-Label Prompt Tuning of Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedMPT: Federated Multi-Label Prompt Tuning of Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FedMPT_Federated_Multi-Label_Prompt_Tuning_of_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FedMPT_Federated_Multi-Label_Prompt_Tuning_of_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-Label Recognition (MLR) based on Vision-Language Models (VLMs) aims to leverage their
pre-trained knowledge to better adapt complex recognition scenarios, thereby enhancing model
robustness. However, for realistic decentralized applications requiring federated learning, adapting
VLMs to each client that possesses private and heterogeneous data can cause the model to overfit
spurious label correlations, consequently triggering irrelevant categories when encountering new
samples. To tackle this problem, we reconsider the federated learning for MLR with a causal model,
in which we adopt a front-door adjustment and decouple the MLR modeling process by intermediate
variables that magnify the oracle label co-occurrence. Guided by our analysis, we propose our
FedMPT, the first method specifically designed for federated MLR. The core idea of FedMPT is to
leverage generalizable conditions to steer federated MLR to mitigate erroneous label activations. To
achieve this, FedMPT introduces an Large Language Model (LLM)-driven pipeline to decipher the
underlying conditions that govern label dependencies. Furthermore, we introduce an optimal transport
between the condition-enriched prompts and the image patches to uncover multiple region-level
semantics. Finally, we generate synergistic predictions from different conditions with a crafted
gating mechanism. Experiments on multiple benchmark datasets show that our proposed approach
achieves competitive results and outperforms SOTA methods under varied settings.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0396 - FedMPT - Federated Multi-Label Prompt Tuning of Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xucong, Wang, Pengkun, Zhao, Zhe, Yu, Liheng, Wang, Shuang, Wang, Yang

