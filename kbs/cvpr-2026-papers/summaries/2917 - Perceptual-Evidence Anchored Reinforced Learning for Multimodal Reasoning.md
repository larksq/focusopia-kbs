---
doc_type: short
full_text: sources/2917 - Perceptual-Evidence Anchored Reinforced Learning for Multimodal Reasoning.md
---

# 2917. Perceptual-Evidence Anchored Reinforced Learning for Multimodal Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Perceptual-Evidence Anchored Reinforced Learning for Multimodal Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Perceptual-Evidence_Anchored_Reinforced_Learning_for_Multimodal_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Perceptual-Evidence_Anchored_Reinforced_Learning_for_Multimodal_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement Learning with Verifiable Rewards (RLVR) has significantly advanced the reasoning
capabilities of Large Language Models (LLMs) and is now being applied to Vision-Language Models
(VLMs). However, vanilla RLVR for VLMs verifies only the final textual output, critically neglecting
the foundational step of visual perception. This oversight leads to visual hallucinations and reward
hacking, as reasoning built upon flawed perception is inherently unreliable. To address this, we
propose PEARL (Perceptual-Evidence Anchored Reinforced Learning), a dual-branch,
perception-reasoning synergistic that strengthens multimodal reasoning by explicitly anchoring it to
verified visual evidence. For each reasoning-oriented QA instance, PEARL first derive a perception
checklist---a set of perception-oriented sub-questions with verifiable answers that probe the
model's understanding of key visual evidence. During training, auxiliary rollouts on this checklist
yield a perceptual reward that both directly reinforces the model's perception ability and acts as a
fidelity gate for reasoning. If the model passes the perception check, its policy update is biased
towards evidence-anchored reasoning. Otherwise, the process is halted to prevent reasoning from
flawed premises. PEARL can be seamlessly integrated with popular RL methods like GRPO and DAPO.
Comprehensive experiments show PEARL achieves substantial gains on multimodal reasoning benchmarks,
e.g., a +9.7% improvement over the baseline and +6.6% over GRPO on MathVerse.

## Key concepts

- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2917 - Perceptual-Evidence Anchored Reinforced Learning for Multimodal Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chi, Qiu, Haibo, Zhang, Qiming, Xu, Yufei, Zeng, Zhixiong, Yang, Siqi, Shi, Peng, Ma, Lin, Zhang, Jing

