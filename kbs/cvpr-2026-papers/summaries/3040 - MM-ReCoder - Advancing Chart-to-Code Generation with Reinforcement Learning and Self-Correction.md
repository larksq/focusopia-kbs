---
doc_type: short
full_text: sources/3040 - MM-ReCoder - Advancing Chart-to-Code Generation with Reinforcement Learning and Self-Correction.md
---

# 3040. MM-ReCoder: Advancing Chart-to-Code Generation with Reinforcement Learning and Self-Correction

**Source type:** CVPR 2026 accepted paper
**Paper title:** MM-ReCoder: Advancing Chart-to-Code Generation with Reinforcement Learning and Self-Correction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_MM-ReCoder_Advancing_Chart-to-Code_Generation_with_Reinforcement_Learning_and_Self-Correction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_MM-ReCoder_Advancing_Chart-to-Code_Generation_with_Reinforcement_Learning_and_Self-Correction_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) have recently demonstrated promising capabilities in
multimodal coding tasks such as chart-to-code generation. However, existing methods primarily rely
on supervised fine-tuning (SFT), which requires the model to learn code patterns through chart-code
pairs but does not expose the model to a code execution environment. Moreover, while self-correction
through execution feedback offers a potential route to improve coding quality, even state-of-the-art
MLLMs have been shown to struggle with effective self-correction. In this work, we introduce
MM-ReCoder, a chart-to-code generation model trained with reinforcement learning (RL) and equipped
with self-correction ability. We propose a two-stage multi-turn self-correction RL strategy based on
Group Relative Policy Optimization (GRPO). The first stage enhances the model's self-correction
ability via rolling out a shared first turn, while the second stage improves the coding capability
with full-trajectory optimization. MM-ReCoder learns to produce more accurate and executable code
through the interaction with the environment and by iteratively correcting its own outputs. Our
results on three chart-to-code benchmarks demonstrate the state-of-the-art performance of
MM-ReCoder.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3040 - MM-ReCoder - Advancing Chart-to-Code Generation with Reinforcement Learning and Self-Correction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Zitian, Zhang, Xu, Yuan, Jianbo, Zou, Yang, Gunjal, Varad, Jiang, Songyao, Modolo, Davide

