---
doc_type: short
full_text: sources/3766 - Chain of Event-Centric Causal Thought for Physically Plausible Video Generation.md
---

# 3766. Chain of Event-Centric Causal Thought for Physically Plausible Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Chain of Event-Centric Causal Thought for Physically Plausible Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Chain_of_Event-Centric_Causal_Thought_for_Physically_Plausible_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Chain_of_Event-Centric_Causal_Thought_for_Physically_Plausible_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Physically Plausible Video Generation (PPVG) has emerged as a promising avenue for modeling
real-world physical phenomena. PPVG requires an understanding of commonsense knowledge, which
remains a challenge for video diffusion models. Current approaches leverage commonsense reasoning
capability of large language models to embed physical concepts into prompts. However, generation
models often render physical phenomena as a single moment defined by prompts, due to the lack of
conditioning mechanisms for modeling causal progression. In this paper, we view PPVG as generating a
sequence of causally connected and dynamically evolving events. To realize this paradigm, we design
two key modules: (1) Physics-driven Event Chain Reasoning. This module decomposes the physical
phenomena described in prompts into multiple elementary event units, leveraging chain-of-thought
reasoning. To mitigate causal ambiguity, we embed physical formulas as constraints to impose
deterministic causal dependencies during reasoning. (2) Transition-aware Cross-modal Prompting
(TCP). To maintain continuity between events, this module transforms causal event units into
temporally aligned vision-language prompts. It summarizes discrete event descriptions to obtain
causally consistent narratives, while progressively synthesizing visual keyframes of individual
events by interactive editing. Comprehensive experiments on PhyGenBench and VideoPhy benchmarks
demonstrate that our framework achieves superior performance in generating physically plausible
videos across diverse physical domains. Code is available at
https://github.com/ZixuanWang0525/CoECT.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3766 - Chain of Event-Centric Causal Thought for Physically Plausible Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zixuan, Hu, Yixin, Wang, Haolan, Chen, Feng, Liu, Yan, Li, Wen, Lei, Yinjie

