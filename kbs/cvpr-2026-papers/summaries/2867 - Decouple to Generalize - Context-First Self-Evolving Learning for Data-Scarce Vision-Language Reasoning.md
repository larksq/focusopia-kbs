---
doc_type: short
full_text: sources/2867 - Decouple to Generalize - Context-First Self-Evolving Learning for Data-Scarce Vision-Language Reasoning.md
---

# 2867. Decouple to Generalize: Context-First Self-Evolving Learning for Data-Scarce Vision-Language Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Decouple to Generalize: Context-First Self-Evolving Learning for Data-Scarce Vision-Language Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Decouple_to_Generalize_Context-First_Self-Evolving_Learning_for_Data-Scarce_Vision-Language_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Decouple_to_Generalize_Context-First_Self-Evolving_Learning_for_Data-Scarce_Vision-Language_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent vision-language models (VLMs) achieve remarkable reasoning through reinforcement learning
(RL), which provides a feasible solution for realizing continuous self-evolving large
vision-language models (LVLMs) in the era of experience. However, RL for VLMs requires abundant
high-quality multimodal data--especially challenging in specialized domains like chemistry, earth
sciences, and multimodal mathematics. Existing strategies such as synthetic data and self-rewarding
mechanisms suffer from limited distributions and alignment difficulties, ultimately causing reward
hacking: models exploit high-reward patterns, collapsing policy entropy and destabilizing training.
We propose DoGe (Decouple to Generalize), a dual-decoupling framework that guides models to first
learn from context rather than problem solving by refocusing on the problem context scenarios
overlooked by synthetic data methods. By decoupling learning process into dual components (Thinker
and Solver), we reasonably quantify the reward signals of this process and propose a two-stage RL
post-training approach from freely exploring context to practically solving tasks. Second, to
increase the diversity of training data, DoGe constructs an evolving curriculum learning pipeline:
an expanded native domain knowledge corpus and an iteratively evolving seed problems pool.
Experiments show that our method consistently outperforms the baseline across various benchmarks,
providing a scalable pathway for realizing self-evolving LVLMs.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2867 - Decouple to Generalize - Context-First Self-Evolving Learning for Data-Scarce Vision-Language Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Tingyu, Sun, Zheng, Wei, Jingxuan, He, Conghui, Wu, Lijun, Tan, Cheng

