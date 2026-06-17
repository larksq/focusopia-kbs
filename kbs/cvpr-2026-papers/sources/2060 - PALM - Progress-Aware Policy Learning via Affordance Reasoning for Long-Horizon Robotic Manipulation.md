---
doc_type: source
venue: CVPR 2026
paper_index: 2060
---

# 2060. PALM: Progress-Aware Policy Learning via Affordance Reasoning for Long-Horizon Robotic Manipulation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_PALM_Progress-Aware_Policy_Learning_via_Affordance_Reasoning_for_Long-Horizon_Robotic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_PALM_Progress-Aware_Policy_Learning_via_Affordance_Reasoning_for_Long-Horizon_Robotic_CVPR_2026_paper.pdf
- Authors: Liu, Yuanzhe, Zhu, Jingyuan, Mo, Yuchen, Li, Gen, Cao, Xu, Jin, Jin, Shen, Yifan, Li, Zhengyuan, Yu, Tianjiao, Yuan, Wenzhen, Ding, Fangqiang, Lourentzou, Ismini
- Local PDF: not downloaded

## Linked summary

- [[summaries/2060 - PALM - Progress-Aware Policy Learning via Affordance Reasoning for Long-Horizon Robotic Manipulation]]

## Concepts

- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Recent advancements in vision-language-action (VLA) models have shown promise in robotic
manipulation, yet they continue to struggle with long-horizon, multi-step tasks. Existing methods
lack internal reasoning mechanisms that can identify task-relevant interaction cues or track
progress within a subtask, leading to critical execution errors such as repeated actions, missed
steps, and premature termination. To address these challenges, we introduce PALM, a VLA framework
that structures policy learning around interaction-centric affordance reasoning and subtask progress
cues. PALM distills complementary affordance representations that capture object relevance, contact
geometry, spatial placements, and motion dynamics, and serve as task-relevant anchors for visuomotor
control. To further stabilize long-horizon execution, PALM predicts continuous within-subtask
progress, enabling seamless subtask transitions. Across extensive simulation and real-world
experiments, PALM consistently outperforms baselines, achieving a 91.8% success rate on LIBERO-LONG,
a 12.5% improvement in average length on CALVIN ABC->D, and a 2ximprovement over real-world
baselines across three long-horizon generalization settings.

