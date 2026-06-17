---
doc_type: short
full_text: sources/3498 - Controllable Federated Prompt Learning at Test Time.md
---

# 3498. Controllable Federated Prompt Learning at Test Time

**Source type:** CVPR 2026 accepted paper
**Paper title:** Controllable Federated Prompt Learning at Test Time
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Controllable_Federated_Prompt_Learning_at_Test_Time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Controllable_Federated_Prompt_Learning_at_Test_Time_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Prompt Learning (FPL) has recently attracted increasing attention for its ability to
leverage large-scale vision-language models such as CLIP within federated learning frameworks. While
existing studies have advanced FPL through personalization strategies to enhance client-specific
performance, personalized models often suffer severe degradation when deployed across unseen domains
due to distribution shifts.In this paper, we take the first step toward exploring Test-Time FPL
(TTFPL), aiming to bridge the cross-domain performance gap with minimal effort, requiring only
unlabeled target-domain data. We propose COTE, a tri-prompt controllable TTFPL framework that
dynamically balances three complementary prompts: the global prompt from standard FPL, the local
prompt from personalized FPL, and the frozen CLIP prompt.Specifically, we introduce a novel
confidence-guided Model-Data Alignment (MoDA) metric in COTE that quantifies alignment at both macro
and micro levels, capturing the consistency between model predictions and data distributions. By
integrating MoDA with model confidence, COTE adaptively adjusts the contribution of each prompt at
test time, enabling robust generalization across heterogeneous clients and unseen domains without
requiring labeled data.Extensive experiments on multiple benchmark datasets demonstrate that our
method consistently improves target-domain performance, setting a new direction for adaptive FPL.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3498 - Controllable Federated Prompt Learning at Test Time]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Rui, Bai, Liang, Guo, Yanming, Ruan, Yirun, Yu, Tianyuan, Lu, Zhihe

