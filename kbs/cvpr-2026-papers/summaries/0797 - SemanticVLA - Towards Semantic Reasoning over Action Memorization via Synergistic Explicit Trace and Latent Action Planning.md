---
doc_type: short
full_text: sources/0797 - SemanticVLA - Towards Semantic Reasoning over Action Memorization via Synergistic Explicit Trace and Latent Action Planning.md
---

# 0797. SemanticVLA: Towards Semantic Reasoning over Action Memorization via Synergistic Explicit Trace and Latent Action Planning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SemanticVLA: Towards Semantic Reasoning over Action Memorization via Synergistic Explicit Trace and Latent Action Planning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ni_SemanticVLA_Towards_Semantic_Reasoning_over_Action_Memorization_via_Synergistic_Explicit_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ni_SemanticVLA_Towards_Semantic_Reasoning_over_Action_Memorization_via_Synergistic_Explicit_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models have emerged as a promising paradigm where pretrained
Vision-Language Models (VLMs) serve as System 2 for high-level reasoning, connected to action
experts as System 1 for low-level motor control.However, current works fail to genuinely leverage
VLM capabilities: VLMs produce latent embeddings that lack semantic interpretability, providing
ambiguous and unstable guidance to downstream policies, while solely action supervision further
causes VLMs to degenerate into parameter-heavy fusion encoders that memorize action patterns rather
than perform generalized reasoning.To bridge this gap, we introduce SemanticVLA, which leverages VLM
reasoning through synergistic dual-path design. Explicit trace reasoning generates interpretable
spatial waypoints as textual coordinate sequences through the VLM's native language interface,
directly reusing its pretrained spatial grounding to provide a thinking process for task planning.
Latent action tokens complement trace reasoning by learning compact visuomotor primitives grounded
in visual observations, providing more fine-grained action representations beyond pure coordinate
prediction. This synergy enables trace reasoning to leverage VLM's multimodal understanding for
refining latent token prediction, while latent tokens provide stable and grounded guidance that
compensates for trace's numerical sensitivity.SemanticVLA achieves 97.0% average success rate on
LIBERO and 65.1% on SimplerEnv WidowX, substantially outperforming strong baselines. More
importantly, SemanticVLA maintains significantly more stable performance under instruction
rephrasing in both simulation suites, and demonstrates strong advantages on real-world long-horizon
and reasoning-intensive tasks.By bridging VLM reasoning and action expert through semantically
explicit trace and visually grounded latent action tokens, our approach enables genuine reasoning
rather than action memorization.

## Key concepts

- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0797 - SemanticVLA - Towards Semantic Reasoning over Action Memorization via Synergistic Explicit Trace and Latent Action Planning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ni, Fei, Chen, Zhuo, Yuan, Yifu, Dong, Zibin, Yao, Xianze, Luo, Shan, Hao, Jianye, Deng, Jiankang, Zafeiriou, Stefanos

