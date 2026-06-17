---
doc_type: short
full_text: sources/2603 - Asking like Socrates - Socrates helps VLMs understand remote sensing images.md
---

# 2603. Asking like Socrates: Socrates helps VLMs understand remote sensing images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Asking like Socrates: Socrates helps VLMs understand remote sensing images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shao_Asking_like_Socrates_Socrates_helps_VLMs_understand_remote_sensing_images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_Asking_like_Socrates_Socrates_helps_VLMs_understand_remote_sensing_images_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent multimodal reasoning models, inspired by DeepSeek-R1, have significantly advanced
vision-language systems. However, in remote sensing (RS) tasks, we observe widespread pseudo
reasoning: models narrate the process of reasoning rather than genuinely reason toward the correct
answer based on visual evidence. We attribute this to the Glance Effect, where a single, coarse
perception of large-scale RS imagery results in incomplete understanding and reasoning based on
linguistic self-consistency instead of visual evidence. To address this, we propose RS-EoT (Remote
Sensing Evidence-of-Thought), a language-driven, iterative visual evidence-seeking paradigm. To
instill this paradigm, we propose SocraticAgent, a self-play multi-agent system that synthesizes
reasoning traces via alternating cycles of reasoning and visual inspection. To enhance and
generalize these patterns, we propose a two-stage progressive RL strategy: first, RL on fine-grained
Grounding tasks to enhance RS-EoT capabilities, followed by RL on RS VQA to generalize to broader
understanding scenarios. Experiments show RS-EoT achieves state-of-the-art performance on multiple
RS VQA and grounding benchmarks. Analyses reveal clear iterative cycles of reasoning and evidence
seeking, confirming RS-EoT mitigates the Glance Effect and enables genuine evidence-grounded
reasoning. Our code, data, and models are available at
https://geox-lab.github.io/Asking_like_Socrates/.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2603 - Asking like Socrates - Socrates helps VLMs understand remote sensing images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shao, Run, Li, Ziyu, Zhang, Zhaoyang, Xu, Linrui, He, Xinran, Yuan, Hongyuan, He, Bolei, Dai, Yongxing, Yan, Yiming, Chen, Yijun, Guo, Wang, Li, Haifeng

