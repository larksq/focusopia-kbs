---
doc_type: short
full_text: sources/3307 - PA-Attack - Guiding Gray-Box Attacks on LVLM Vision Encoders with Prototypes and Attention.md
---

# 3307. PA-Attack: Guiding Gray-Box Attacks on LVLM Vision Encoders with Prototypes and Attention

**Source type:** CVPR 2026 accepted paper
**Paper title:** PA-Attack: Guiding Gray-Box Attacks on LVLM Vision Encoders with Prototypes and Attention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mei_PA-Attack_Guiding_Gray-Box_Attacks_on_LVLM_Vision_Encoders_with_Prototypes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mei_PA-Attack_Guiding_Gray-Box_Attacks_on_LVLM_Vision_Encoders_with_Prototypes_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision-Language Models (LVLMs) are foundational to modern multimodal applications, yet their
susceptibility to adversarial attacks remains a critical concern. Prior white-box attacks rarely
generalize across tasks, and black-box methods depend on expensive transfer, which limits
efficiency. The vision encoder, standardized and often shared across LVLMs, provides a stable
gray-box pivot with strong cross-model transfer. Building on this premise, we introduce PA-Attack
(Prototype-Anchored Attentive Attack). PA-Attack begins with a prototype-anchored guidance that
provides a stable attack direction towards a general and dissimilar prototype, tackling the
attribute-restricted issue and limited task generalization of vanilla attacks. Building on this, we
propose a two-stage attention enhancement mechanism: (i) leverage token-level attention scores to
concentrate perturbations on critical visual tokens, and (ii) adaptively recalibrate attention
weights to track the evolving attention during the adversarial process. Extensive experiments across
diverse downstream tasks and LVLM architectures show that PA-Attack achieves an average 75.1% score
reduction rate (SRR), demonstrating strong attack effectiveness, efficiency, and task generalization
in LVLMs.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3307 - PA-Attack - Guiding Gray-Box Attacks on LVLM Vision Encoders with Prototypes and Attention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mei, Hefei, Wang, Zirui, Xu, Chang, Guo, Jianyuan, Dong, Minjing

