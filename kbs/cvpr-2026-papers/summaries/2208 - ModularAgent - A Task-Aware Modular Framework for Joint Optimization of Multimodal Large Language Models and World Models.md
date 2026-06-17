---
doc_type: short
full_text: sources/2208 - ModularAgent - A Task-Aware Modular Framework for Joint Optimization of Multimodal Large Language Models and World Models.md
---

# 2208. ModularAgent: A Task-Aware Modular Framework for Joint Optimization of Multimodal Large Language Models and World Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** ModularAgent: A Task-Aware Modular Framework for Joint Optimization of Multimodal Large Language Models and World Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhan_ModularAgent_A_Task-Aware_Modular_Framework_for_Joint_Optimization_of_Multimodal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhan_ModularAgent_A_Task-Aware_Modular_Framework_for_Joint_Optimization_of_Multimodal_CVPR_2026_paper.pdf

## Abstract-backed summary

Building generalist embodied agents requires a unified system that can interpret multimodal goals,
model environment dynamics, and execute reliable actions across diverse real-world tasks. Multimodal
large language models (MLLMs) offer strong semantic priors and cross-modal generalization, while
world models (WMs) provide actionable latent dynamics for prediction and control. Their combination
holds promise for open-ended embodied intelligence, yet introduces two key challenges: (1)
establishing a tight coupling between the semantic intent from MLLMs and the dynamic state
representations within the WM's latent space, and (2) achieving task-aware adaptability that
supports multi-task learning and cross-environment generalization. To address these limitations, we
propose ModularAgent, a task-aware dynamic joint framework that enables bidirectional coupling
between MLLMs and WMs. ModularAgent establishes two complementary pathways: a forward path that
injects MLLM representations into the WMs latent space for semantically guided imagination, and a
backward path where WM-generated feedback refines the MLLMs semantic space via dense
text-conditioned rewards. This bidirectional interaction is realized through three synergistic
components: Task-Aware Dynamic Joint Learning, Task-Aware Behavior Learning, and MLLM-WM Joint
Optimization, which together harmonize semantic reasoning and dynamic prediction. Extensive
experiments across multi-task and cross-environment settings demonstrate superior stability and
generalization over state-of-the-art baselines, marking a step toward open-ended embodied learning.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2208 - ModularAgent - A Task-Aware Modular Framework for Joint Optimization of Multimodal Large Language Models and World Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhan, Yu-Wei, Wang, Xin, Mao, Pengzhe, Feng, Tongtong, Wang, Ren, Zhu, Wenwu

