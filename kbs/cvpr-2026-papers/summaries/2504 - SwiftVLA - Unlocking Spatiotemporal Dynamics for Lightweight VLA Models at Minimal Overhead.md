---
doc_type: short
full_text: sources/2504 - SwiftVLA - Unlocking Spatiotemporal Dynamics for Lightweight VLA Models at Minimal Overhead.md
---

# 2504. SwiftVLA: Unlocking Spatiotemporal Dynamics for Lightweight VLA Models at Minimal Overhead

**Source type:** CVPR 2026 accepted paper
**Paper title:** SwiftVLA: Unlocking Spatiotemporal Dynamics for Lightweight VLA Models at Minimal Overhead
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ni_SwiftVLA_Unlocking_Spatiotemporal_Dynamics_for_Lightweight_VLA_Models_at_Minimal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ni_SwiftVLA_Unlocking_Spatiotemporal_Dynamics_for_Lightweight_VLA_Models_at_Minimal_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models built on pretrained Vision-Language Models (VLMs) show strong
potential but are limited in practicality due to their large parameter counts. To mitigate this
issue, using a lightweight VLM has been explored, but it compromises spatiotemporal reasoning.
Although some methods suggest that incorporating additional 3D inputs can help, they usually rely on
large VLMs to fuse 3D and 2D inputs and still lack temporal understanding. Therefore, we propose
SwiftVLA, an architecture that enhances a compact model with 4D understanding while preserving
design efficiency. Specifically, our approach features a pretrained 4D visual geometry transformer
with a temporal cache that incrementally extracts 4D features from 2D images. Then, to enhance the
VLM's ability to exploit both 2D images and 4D features, we introduce Fusion Tokens, a set of
learnable tokens trained with a future prediction objective to generate unified representations for
action generation. Finally, we introduce a mask-and-reconstruct strategy that randomly masks 4D
inputs to the VLM and trains the VLA to reconstruct the masked features. This self-reconstruction
objective helps learn effective 4D representations, allowing the 4D branch to be dropped at
inference with minimal performance loss. Extensive experiments in real and simulated environments
show that SwiftVLA outperforms lightweight baselines and rivals VLAs up to 7xlarger. On edge
devices, SwiftVLA achieves comparable performance while being 18xfaster than the \pi_0 and reducing
the memory footprint by 12x.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2504 - SwiftVLA - Unlocking Spatiotemporal Dynamics for Lightweight VLA Models at Minimal Overhead]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ni, Chaojun, Chen, Cheng, Wang, Xiaofeng, Zhu, Zheng, Zheng, Wenzhao, Wang, Boyuan, Chen, Tianrun, Zhao, Guosheng, Li, Haoyun, Dong, Zhehao, Zhang, Qiang, Ye, Yun, Wang, Yang, Huang, Guan, Mei, Wenjun

