---
doc_type: short
full_text: sources/1803 - FantasyVLN - Unified Multimodal Chain-of-Thought Reasoning for Vision-and-Language Navigation.md
---

# 1803. FantasyVLN: Unified Multimodal Chain-of-Thought Reasoning for Vision-and-Language Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FantasyVLN: Unified Multimodal Chain-of-Thought Reasoning for Vision-and-Language Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zuo_FantasyVLN_Unified_Multimodal_Chain-of-Thought_Reasoning_for_Vision-and-Language_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zuo_FantasyVLN_Unified_Multimodal_Chain-of-Thought_Reasoning_for_Vision-and-Language_Navigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Achieving human-level performance in Vision-and-Language Navigation (VLN) requires an embodied agent
to understand textual instructions, perceive visual observations, and reason over long action
sequences. Recent works, such as NavCoT and NavGPT-2, demonstrate the potential of Chain-of-Thought
(CoT) reasoning for improving interpretability and long-horizon planning. Moreover, multimodal
extensions like OctoNav-R1 and CoT-VLA further validate CoT as a promising pathway toward human-like
navigation reasoning. However, existing approaches face critical drawbacks: purely textual CoTs lack
visual perception and easily overfit to sparse annotated reasoning steps, while multimodal CoTs
incur severe token inflation by generating imagined visual observations, making real-time navigation
impractical. In this work, we propose FantasyVLN, a unified implicit reasoning framework that
preserves the benefits of CoT reasoning without explicit token overhead. Specifically, imagined
visual tokens are encoded into a compact latent space using a pretrained Visual AutoRegressor (VAR)
during CoT reasoning training, and the model jointly learns from textual, visual, and multimodal CoT
modes under a unified multi-CoT strategy. At inference, our model performs direct
instruction-to-action mapping while still enjoying reasoning-aware representations. Extensive
experiments on LH-VLN show that our approach achieves reasoning-aware yet real-time navigation,
improving success rates and efficiency while reducing inference latency by an order of magnitude
compared to explicit CoT methods. Code is available at https://github.com/Fantasy-AMAP/fantasy-vln.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Source note

- [[sources/1803 - FantasyVLN - Unified Multimodal Chain-of-Thought Reasoning for Vision-and-Language Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zuo, Jing, Mu, Lingzhou, Jiang, Fan, Ma, Chengcheng, Xu, Mu, Qi, Yonggang

