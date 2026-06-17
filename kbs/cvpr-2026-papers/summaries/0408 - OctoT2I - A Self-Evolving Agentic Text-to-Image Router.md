---
doc_type: short
full_text: sources/0408 - OctoT2I - A Self-Evolving Agentic Text-to-Image Router.md
---

# 0408. OctoT2I: A Self-Evolving Agentic Text-to-Image Router

**Source type:** CVPR 2026 accepted paper
**Paper title:** OctoT2I: A Self-Evolving Agentic Text-to-Image Router
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_OctoT2I_A_Self-Evolving_Agentic_Text-to-Image_Router_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_OctoT2I_A_Self-Evolving_Agentic_Text-to-Image_Router_CVPR_2026_paper.pdf

## Abstract-backed summary

The explosive growth of Text-to-Image (T2I) models, from large-scale versions to lightweight,
real-time ones, now faces diminishing marginal returns from single-model scaling. Agentic T2I
methods emerged to alleviate this bottleneck by using multiple models. However, existing agentic T2I
methods suffer from three key challenges: reliance on expensive handcrafted priors or human
annotations, rigid single-path decision mechanisms, and a neglect of inference efficiency. To
address these challenges, we introduce OctoT2I, a novel agentic framework that reformulates the T2I
task as a joint optimization of generation quality and inference efficiency. OctoT2I implements a
stateful, multi-round routing strategy that adaptively selects the most suitable tool based on its
knowledge and memory. This strategy is enabled by a knowledge base built from scratch by our novel
Self-Evolving Mechanism. This mechanism, which requires no human supervision, first autonomously
defines foundational Conceptual Dimensions (e.g., style, color, count) and then intelligently
explores their combinations via an iterative "Propose--Solve--Evaluate--Learn" (PSEL) loop. The PSEL
loop efficiently discovers each tool's capability frontier, driving continuous improvement without
external guidance. Extensive experiments demonstrate that OctoT2I achieves competitive performance
(0.96) on GenEval while delivering a 90.3% inference speedup and a 56.6% energy-efficiency gain over
the leading baseline (Flow-GRPO), striking an exceptional balance between performance and
efficiency. Code and models will be made available.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0408 - OctoT2I - A Self-Evolving Agentic Text-to-Image Router]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Xu, Chen, Bin, Li, Gehui, Duan, Yule, Wang, Ronggang, Zhang, Jian

