---
doc_type: source
venue: CVPR 2026
paper_index: 2781
---

# 2781. HiF-VLA: Hindsight, Insight and Foresight through Motion Representation for Vision-Language-Action Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_HiF-VLA_Hindsight_Insight_and_Foresight_through_Motion_Representation_for_Vision-Language-Action_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_HiF-VLA_Hindsight_Insight_and_Foresight_through_Motion_Representation_for_Vision-Language-Action_CVPR_2026_paper.pdf
- Authors: Lin, Minghui, Ding, Pengxiang, Wang, Shu, Zhuang, Zifeng, Liu, Yang, Tong, Xinyang, Song, Wenxuan, Lyu, Shangke, Huang, Siteng, Wang, Donglin
- Local PDF: not downloaded

## Linked summary

- [[summaries/2781 - HiF-VLA - Hindsight, Insight and Foresight through Motion Representation for Vision-Language-Action Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-Language-Action (VLA) models have recently enabled robotic manipulation by grounding visual
and linguistic cues into actions. However, most VLAs assume the Markov property, relying only on the
current observation and thus suffering from temporal myopia that degrades long-horizon coherence. In
this work, we view motion as a more compact and informative representation of temporal context and
world dynamics, capturing inter-state changes while filtering static pixel-level noise. From this
perspective, HiF-VLA equips a motion-centric world model for the VLA, enabling agents to reason
about temporal dynamics for future evolution during action generation. Building on this idea, we
propose HiF-VLA (Hindsight, Insight, and Foresight for VLAs), a unified framework that leverages
motion for bidirectional temporal reasoning. HiF-VLA encodes past dynamics through hindsight priors,
anticipates future motion via foresight reasoning, and integrates both through a hindsight-modulated
joint expert to enable a "think-while-acting" paradigm for long-horizon manipulation. As a result,
HiF-VLA surpasses strong baselines on LIBERO-Long and CALVIN ABC-D benchmarks, while incurring
negligible additional inference latency. Furthermore, HiF-VLA achieves substantial improvements in
real-world long-horizon manipulation tasks, demonstrating its broad effectiveness in practical
robotic settings.

