---
doc_type: source
venue: CVPR 2026
paper_index: 3604
---

# 3604. Learning to See and Act: Task-Aware Virtual View Exploration for Robotic Manipulation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_Learning_to_See_and_Act_Task-Aware_Virtual_View_Exploration_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_Learning_to_See_and_Act_Task-Aware_Virtual_View_Exploration_for_CVPR_2026_paper.pdf
- Authors: Bai, Yongjie, Wang, Zhouxia, Liu, Yang, Luo, Kaijun, Wen, Yifan, Dai, Mingtong, Chen, Weixing, Chen, Ziliang, Liu, Lingbo, Li, Guanbin, Lin, Liang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3604 - Learning to See and Act - Task-Aware Virtual View Exploration for Robotic Manipulation]]

## Concepts

- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Recent vision-language-action (VLA) models for multi-task robot manipulation often rely on fixed
camera setups and shared visual encoders, which limit their performance under occlusions and during
cross-task transfer. To address these challenges, we propose Task-aware Virtual View Exploration
(TVVE), a framework that learns to select task-relevant virtual camera viewpoints and dynamically
re-render observations from a reconstructed scene representation using the selected viewpoints. To
enable efficient view selection, we train an exploration policy in a pseudo-environment. In
addition, we introduce a Task-aware Mixture-of-Experts (TaskMoE) visual encoder that routes visual
features to task-specialized experts, mitigating interference in multi-task learning. To evaluate
robustness under distribution shifts, we construct RLBench-OG, an out-of-distribution benchmark with
visual perturbations and camera pose variations. Experiments on RLBench and RLBench-OG demonstrate
that TVVE achieves higher success rates than strong baselines, while real-robot experiments further
confirm its robustness to visual disturbances and unseen instructions. Code and visualizations are
available at: https://hcplab-sysu.github.io/TAVP.

