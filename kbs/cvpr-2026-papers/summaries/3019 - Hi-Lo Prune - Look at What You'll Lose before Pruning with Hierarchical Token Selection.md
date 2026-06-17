---
doc_type: short
full_text: sources/3019 - Hi-Lo Prune - Look at What You'll Lose before Pruning with Hierarchical Token Selection.md
---

# 3019. Hi-Lo Prune: Look at What You'll Lose before Pruning with Hierarchical Token Selection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hi-Lo Prune: Look at What You'll Lose before Pruning with Hierarchical Token Selection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Hi-Lo_Prune_Look_at_What_Youll_Lose_before_Pruning_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Hi-Lo_Prune_Look_at_What_Youll_Lose_before_Pruning_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) have achieved remarkable progress in vision-language
understanding, yet processing long visual token sequences remains computationally expensive.
Existing approaches mitigate this cost by reducing image tokens, either by discarding them after the
visual encoder or by pruning them in the early Transformer layers of the LLM. While these strategies
improve efficiency, they inevitably discard informative visual content and risk degrading downstream
reasoning performance. To address this challenge, we introduce Hi-Lo Prune, a training-free pruning
strategy that is built on a simple principle: look at what you will lose before you remove it.
Instead of directly dropping tokens, Hi-Lo Prune first identifies which tokens are safe to prune
through a coarse-to-fine selection process, and then encourages the model to absorb their
information before pruning occurs. Specifically, the framework consists of three stages: (1)
Hierarchical Pruning Token Selection. After visual encoding, we apply a coarse-to-fine process that
identifies tokens to retain and selects a critical set of pruning candidates from redundant ones.
(2) Attention-Guided Candidate Token Merge. Before removing selected tokens, an attention mechanism
is applied to the early LLM layers, which explicitly transfers information from these candidates to
the retained tokens. (3) Low-informative Candidate Token Removal. At a designated Transformer layer,
the pruned tokens are removed, reducing computation for all subsequent layers. This design enables
aggressive early-layer pruning while preserving critical visual cues. Experiments on Qwen2-VL,
Qwen2.5-VL, and Qwen3-VL demonstrate that Hi-Lo Prune consistently outperforms existing pruning
methods across multiple benchmarks, achieving strong performance even under high pruning ratios
without any fine-tuning.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/3019 - Hi-Lo Prune - Look at What You'll Lose before Pruning with Hierarchical Token Selection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Zixun, Dong, Yubo, Fan, Hehe, Yang, Yi

