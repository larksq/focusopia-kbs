---
doc_type: short
full_text: sources/1469 - Thinking in Uncertainty - Mitigating Hallucinations in MLRMs with Latent Entropy-Aware Decoding.md
---

# 1469. Thinking in Uncertainty: Mitigating Hallucinations in MLRMs with Latent Entropy-Aware Decoding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Thinking in Uncertainty: Mitigating Hallucinations in MLRMs with Latent Entropy-Aware Decoding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Thinking_in_Uncertainty_Mitigating_Hallucinations_in_MLRMs_with_Latent_Entropy-Aware_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Thinking_in_Uncertainty_Mitigating_Hallucinations_in_MLRMs_with_Latent_Entropy-Aware_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in multimodal large reasoning models (MLRMs) have significantly improved
performance in visual question answering. However, we observe that transition words (e.g., because,
however, and wait) are closely associated with hallucinations and tend to exhibit high-entropy
states. We argue that adequate contextual reasoning information can be directly extracted from the
token probability distribution. Inspired by superposed representation theory, we propose leveraging
latent superposed reasoning to integrate multiple candidate semantics and maintain latent reasoning
trajectories. The hypothesis is that reliance on discrete textual inputs may drive the model toward
sequential explicit reasoning, underutilizing dense contextual cues during high-entropy reasoning
stages. Therefore, we propose constructing rich semantic representations from the token probability
distributions to enhance in-context reasoning. With this goal, we present Latent Entropy-Aware
Decoding (LEAD), an efficient plug-and-play decoding strategy that leverages semantic context to
achieve reliable reasoning. The heart of our method lies in entropy-aware reasoning mode switching.
The model employs probability-weighted continuous embeddings under high-entropy states and
transitions back to discrete token embeddings as entropy decreases. Moreover, we propose a
prior-guided visual anchor injection strategy that encourages the model to focus on visual
information. Extensive experiments show that LEAD effectively mitigates hallucinations across
various MLRMs on multiple benchmarks.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Source note

- [[sources/1469 - Thinking in Uncertainty - Mitigating Hallucinations in MLRMs with Latent Entropy-Aware Decoding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Zhongxing, Wang, Zhonghua, Qian, Zhe, Shi, Dachuan, Tang, Feilong, Hu, Ming, Su, Shiyan, Zou, Xiaocheng, Feng, Wei, Mahapatra, Dwarikanath, Peng, Yifan, Lin, Minquan, Ge, Zongyuan

