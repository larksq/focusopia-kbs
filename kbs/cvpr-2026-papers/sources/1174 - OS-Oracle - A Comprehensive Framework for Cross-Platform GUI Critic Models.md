---
doc_type: source
venue: CVPR 2026
paper_index: 1174
---

# 1174. OS-Oracle: A Comprehensive Framework for Cross-Platform GUI Critic Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_OS-Oracle_A_Comprehensive_Framework_for_Cross-Platform_GUI_Critic_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_OS-Oracle_A_Comprehensive_Framework_for_Cross-Platform_GUI_Critic_Models_CVPR_2026_paper.pdf
- Authors: Wu, Zhenyu, Xie, Jingjing, Li, Zehao, Yang, Bowen, Sun, Qiushi, Liu, Zhaoyang, Liu, Zhoumianze, Qiao, Yu, Yue, Xiangyu, Wang, Zun, Ding, Zichen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1174 - OS-Oracle - A Comprehensive Framework for Cross-Platform GUI Critic Models]]

## Concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/gui-agents|GUI Agents]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

The deployment of autonomous agents in Graphical User Interface (GUI) environments confronts
significant challenges, notably error accumulation in long-horizon tasks and the severe consequences
of irreversible operations. While critic models that provide real-time action assessment offer a
promising solution, their effectiveness is hindered by the lack of diverse, high-quality GUI
feedback data and public critic benchmarks for computer use.To bridge these gaps,we introduce
OS-Oracle that makes three core contributions:(1) a scalable data pipeline for synthesizing
cross-platform GUI critic data;(2) a two-stage training paradigm combining supervised fine-tuning
(SFT) and consistency-preserving group relative policy optimization (CP-GRPO); (3) OS-Critic Bench,
a holistic benchmark for evaluating critic model performance across Mobile, Web, and Desktop
platforms.Leveraging this framework, we curate a high-quality dataset containing 310k critic
samples. The resulting critic model, OS-Oracle-7B, achieves impressive performance,and further
reduces error rates, which improves the capability of GUI agents in dynamic environments. All codes,
data and checkpoints will be made public.

