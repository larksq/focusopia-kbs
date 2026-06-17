---
doc_type: source
venue: CVPR 2026
paper_index: 3488
---

# 3488. Shedding Light on VLN Robustness: A Black-box Framework for Indoor Lighting-based Adversarial Attack

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Shedding_Light_on_VLN_Robustness_A_Black-box_Framework_for_Indoor_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Shedding_Light_on_VLN_Robustness_A_Black-box_Framework_for_Indoor_CVPR_2026_paper.pdf
- Authors: Li, Chenyang, Tang, Wenbing, Huang, Yihao, Zhan, Sinong Simon, Hu, Ming, Jia, Xiaojun, Liu, Yang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3488 - Shedding Light on VLN Robustness - A Black-box Framework for Indoor Lighting-based Adversarial Attack]]

## Concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Abstract

Vision-and-Language Navigation (VLN) agents have made remarkable progress, but their robustness
remains insufficiently studied. Existing adversarial evaluations often rely on perturbations that
manifest as unusual textures rarely encountered in everyday indoor environments. Errors under such
contrived conditions have limited practical relevance, as real-world agents are unlikely to
encounter such artificial patterns. In this work, we focus on indoor lighting, an intrinsic yet
largely overlooked scene attribute that strongly influences navigation. We propose Indoor
Lighting-based Adversarial Attack (ILA), a black-box framework that manipulates global illumination
to disrupt VLN agents. Motivated by typical household lighting usage, we design two attack modes:
Static Indoor Lighting-based Attack (SILA), where the lighting intensity remains constant throughout
an episode, and Dynamic Indoor Lighting-based Attack (DILA), where lights are switched on or off at
critical moments to induce abrupt illumination changes. We evaluate ILA on two state-of-the-art VLN
models across three navigation tasks. Results show that ILA significantly increases failure rates
while reducing trajectory efficiency, revealing previously unrecognized vulnerabilities of VLN
agents to realistic indoor lighting variations. Our code is available at
https://github.com/LiChenyang0820/ILA4VLN.

