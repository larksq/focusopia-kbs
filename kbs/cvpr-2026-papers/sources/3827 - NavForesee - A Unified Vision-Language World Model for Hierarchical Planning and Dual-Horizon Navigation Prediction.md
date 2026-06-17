---
doc_type: source
venue: CVPR 2026
paper_index: 3827
---

# 3827. NavForesee: A Unified Vision-Language World Model for Hierarchical Planning and Dual-Horizon Navigation Prediction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_NavForesee_A_Unified_Vision-Language_World_Model_for_Hierarchical_Planning_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_NavForesee_A_Unified_Vision-Language_World_Model_for_Hierarchical_Planning_and_CVPR_2026_paper.pdf
- Authors: Liu, Fei, Xie, Shichao, Luo, Minghua, Chu, Zedong, Hu, Junjun, Wu, Xiaolong, Xu, Mu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3827 - NavForesee - A Unified Vision-Language World Model for Hierarchical Planning and Dual-Horizon Navigation Prediction]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Embodied navigation for long-horizon tasks, guided by complex natural language instructions, remains
a formidable challenge in artificial intelligence. Existing agents often struggle with robust
long-term planning about unseen environments, leading to high failure rates. To address these
limitations, we introduce NavForesee, a novel Vision-Language Model (VLM) that unifies high-level
language planning and predictive world model imagination within a single, unified framework.Our
approach empowers a single VLM to concurrently perform planning and predictive foresight.
Conditioned on the full instruction and historical observations, the model is trained to understand
the navigation instructions by decomposing the task, tracking its progress, and formulating the
subsequent sub-goal. Simultaneously, it functions as a generative world model, providing crucial
foresight by predicting short-term environmental dynamics and long-term navigation milestones. The
VLM's structured plan guides its targeted prediction, while the imagined future provides rich
context to inform the navigation actions, creating a powerful internal feedback loop of
perception-planning/prediction-action. We demonstrate through extensive experiments on the R2R-CE
and RxR-CE benchmark that NavForesee achieves highly competitive performance in complex scenarios.
Our work highlights the immense potential of fusing explicit language planning with implicit
spatiotemporal prediction, paving the way for more intelligent and capable embodied agents.

