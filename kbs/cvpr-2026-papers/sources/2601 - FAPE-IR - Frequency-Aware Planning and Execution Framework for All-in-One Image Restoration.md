---
doc_type: source
venue: CVPR 2026
paper_index: 2601
---

# 2601. FAPE-IR: Frequency-Aware Planning and Execution Framework for All-in-One Image Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_FAPE-IR_Frequency-Aware_Planning_and_Execution_Framework_for_All-in-One_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_FAPE-IR_Frequency-Aware_Planning_and_Execution_Framework_for_All-in-One_Image_Restoration_CVPR_2026_paper.pdf
- Authors: Liu, Jingren, Xu, Shuning, Yang, Qirui, Wang, Yun, Chen, Xiangyu, Ji, Zhong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2601 - FAPE-IR - Frequency-Aware Planning and Execution Framework for All-in-One Image Restoration]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/world-models|World Models]]

## Abstract

All-in-One Image Restoration (AIO-IR) aims to develop a unified model that can handle multiple
degradations under complex conditions. However, existing methods often rely on task-specific designs
or latent routing strategies, making it hard to adapt to real-world scenarios with various
degradations. We propose FAPE-IR, a Frequency-Aware Planning and Execution framework for image
restoration. It uses a frozen Multimodal Large Language Model (MLLM) as a planner to analyze
degraded images and generate concise, frequency-aware restoration plans. These plans guide a
LoRA-based Mixture-of-Experts (LoRA-MoE) module within a diffusion-based executor, which dynamically
selects high- or low-frequency experts, complemented by frequency features of the input image. To
further improve restoration quality and reduce artifacts, we introduce adversarial training and a
frequency regularization loss. By coupling semantic planning with frequency-based restoration,
FAPE-IR offers a unified and interpretable solution for all-in-one image restoration. Extensive
experiments show that FAPE-IR achieves state-of-the-art performance across seven restoration tasks
and exhibits strong zero-shot generalization under mixed degradations. Code is available at
https://github.com/Programmergg/FAPE-IR.

