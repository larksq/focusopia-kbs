---
doc_type: short
full_text: sources/1976 - Prune2Drive - A Plug-and-Play Framework for Accelerating Vision-Language Models in Autonomous Driving.md
---

# 1976. Prune2Drive: A Plug-and-Play Framework for Accelerating Vision-Language Models in Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prune2Drive: A Plug-and-Play Framework for Accelerating Vision-Language Models in Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_Prune2Drive_A_Plug-and-Play_Framework_for_Accelerating_Vision-Language_Models_in_Autonomous_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_Prune2Drive_A_Plug-and-Play_Framework_for_Accelerating_Vision-Language_Models_in_Autonomous_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have emerged as a promising paradigm in autonomous driving (AD),
providing a unified framework for perception and decisionmaking. However, their real-world
deployment is hindered by significant computational overhead when processing high-resolution,
multi-view images. This complexity stems from the massive number of visual tokens, which increases
inference latency and memory consumption due to the quadratic complexity of self-attention. To
address these challenges, we propose Prune2Drive, a plug-and-play visual token pruning framework for
multi-view VLMs in AD. Prune2Drive introduces two core innovations: (i) a diversity-aware token
selection mechanism that prioritizes semantic and spatial coverage across views, and (ii) a
view-adaptive pruning controller that automatically learns optimal pruning ratios based on camera
importance to downstream tasks. Unlike prior methods, Prune2Drive requires no model retraining or
access to attention maps, ensuring compatibility with modern efficient attention implementations.
Extensive experiments on the DriveLM and DriveLMM-o1 benchmarks demonstrate that Prune2Drive
achieves significant speedups and memory savings with minimal performance impact. When retaining
only 10% of visual tokens, our method achieves a 6.40x speedup in the prefilling phase and consumes
only 13.4% of the original FLOPs, with a mere 3% average performance drop on the DriveLM benchmark.
Code is available at: https://github.com/MinhaoXiong/Prune2Drive.git

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1976 - Prune2Drive - A Plug-and-Play Framework for Accelerating Vision-Language Models in Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiong, Minhao, Wen, Zichen, Gu, Zhuangcheng, Liu, Xuyang, Zhang, Rui, Kang, Hengrui, Yang, Jiabing, Zhang, Junyuan, Li, Weijia, He, Conghui, Zhang, Linfeng

