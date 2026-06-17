---
doc_type: short
full_text: sources/1857 - Reinforce to Learn, Elect to Reason - A Dual Paradigm for Video Reasoning.md
---

# 1857. Reinforce to Learn, Elect to Reason: A Dual Paradigm for Video Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reinforce to Learn, Elect to Reason: A Dual Paradigm for Video Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Reinforce_to_Learn_Elect_to_Reason_A_Dual_Paradigm_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Reinforce_to_Learn_Elect_to_Reason_A_Dual_Paradigm_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Video reasoning has advanced with large multimodal models (LMMs), yet their inference is often a
single pass that returns an answer without verifying whether the reasoning is evidence-aligned. We
introduce **Reinforce to Learn, Elect to Reason (RLER)**, a dual paradigm that decouples learning to
produce evidence from obtaining a reliable answer. In **RLER-Training**, we optimize the policy with
group-relative reinforcement learning (RL) and 3 novel task-driven rewards: Frame-sensitive reward
grounds reasoning on explicit key frames, Think-transparency reward shapes readable and parsable
reasoning traces, and Anti-repetition reward boosts information density. These signals teach the
model to emit structured, machine-checkable evidence and potentiate reasoning capabilities. In
**RLER-Inference**, we apply a train-free orchestrator that generates a small set of diverse
candidates, parses their answers and cited frames, scores them by evidence consistency, confidence,
transparency, and non-redundancy, and then performs a robust evidence-weighted election. This closes
the loop between producing and using evidence, improving reliability and interpretability without
enlarging the model. We comprehensively evaluate RLER against various open-source and RL-based LMMs
on 8 representative benchmarks. RLER achieves state of the art across all benchmarks and delivers an
average improvement of 6.3 % over base models, while using on average 3.1 candidates per question,
indicating a favorable balance between compute and quality. The results support a simple thesis:
making evidence explicit during learning and electing by evidence during inference is a robust path
to trustworthy video reasoning.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1857 - Reinforce to Learn, Elect to Reason - A Dual Paradigm for Video Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Songyuan, Yu, Weijiang, Ma, Jilin, Liu, Ziyu, Tang, Guijian, Yang, Wenjing, Tan, Huibin, Xiao, Nong

