---
doc_type: short
full_text: sources/2536 - MM-ACT - Learn from Multimodal Parallel Generation to Act.md
---

# 2536. MM-ACT: Learn from Multimodal Parallel Generation to Act

**Source type:** CVPR 2026 accepted paper
**Paper title:** MM-ACT: Learn from Multimodal Parallel Generation to Act
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_MM-ACT_Learn_from_Multimodal_Parallel_Generation_to_Act_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_MM-ACT_Learn_from_Multimodal_Parallel_Generation_to_Act_CVPR_2026_paper.pdf

## Abstract-backed summary

A generalist robotic policy needs both semantic understanding for task planning and the ability to
interact with the environment through predictive capabilities. To tackle this, we present MM-ACT, a
unified Vision-Language-Action (VLA) model that integrates text, image, and action in shared token
space and performs generation across all three modalities. MM-ACT adopts a re-mask parallel decoding
strategy for text and image generation, and employs a one-step parallel decoding strategy for action
generation to improve efficiency. We introduce Context-Shared Multimodal Learning, a unified
training paradigm that supervises generation in all three modalities from a shared context,
enhancing action generation through cross-modal learning. Experiments were conducted on the LIBERO
simulation and Franka real-robot setups as well as RoboTwin2.0 to assess in-domain and out-of-domain
performances respectively. Our approach achieves a success rate of 96.3% on LIBERO, 72.0% across
three tasks of real Franka, and 52.38% across eight bimanual tasks of RoboTwin2.0 with an additional
gain of 9.25% from cross-modal learning. We release our codes, models and data at
https://github.com/HHYHRHY/MM-ACT.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2536 - MM-ACT - Learn from Multimodal Parallel Generation to Act]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Haotian, Chen, Xinyi, Wang, Bin, Chen, Mingkang, Liu, Yitian, Zhang, Yuhao, Chen, Zanxin, Yang, Tianshuo, Chen, Yilun, Pang, Jiangmiao, Liu, Dong, Yang, Xiaokang, Mu, Yao, Shao, Wenqi, Luo, Ping

