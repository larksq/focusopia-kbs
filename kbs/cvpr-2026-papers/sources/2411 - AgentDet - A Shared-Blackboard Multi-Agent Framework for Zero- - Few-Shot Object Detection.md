---
doc_type: source
venue: CVPR 2026
paper_index: 2411
---

# 2411. AgentDet: A Shared-Blackboard Multi-Agent Framework for Zero-/Few-Shot Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_AgentDet_A_Shared-Blackboard_Multi-Agent_Framework_for_Zero-Few-Shot_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AgentDet_A_Shared-Blackboard_Multi-Agent_Framework_for_Zero-Few-Shot_Object_Detection_CVPR_2026_paper.pdf
- Authors: Li, Haolin, Wang, Yaohua, Yan, Ze, Wen, Lijie, Huang, Biqing
- Local PDF: not downloaded

## Linked summary

- [[summaries/2411 - AgentDet - A Shared-Blackboard Multi-Agent Framework for Zero- - Few-Shot Object Detection]]

## Concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]

## Abstract

Large multimodal language models have made rapid progress on vision-language tasks, yet their
potential for zero-/few-shot object detection (ZSOD/FSOD) under a closed set of target classes has
yet to be fully explored.. ZSOD/FSOD is hampered by data scarcity and catastrophic forgetting.
Although vision-language models (VLMs) demonstrated excellent performance on multiple benchmarks,
they typically rely on large-scale visual pre-training, which is inconsistent with the goal of FSOD
to test generalization to new categories under limited supervision. We introduce AgentDet, a
shared-blackboard multi-agent framework that unifies ZSOD and FSOD via pseudo-incremental learning.
AgentDet decouples detection into four cooperating roles--Agent-Scout, Agent-Pinner, Agent-Curator,
and Agent-Judge--which collaboratively maintain a Shared Blackboard and a Knowledge Base. For
efficiency, we only train Agent-Judge by updating its image encoder and LLM-based detection head,
which is a lightweight recipe that encourages generalization to previously unseen categories. On
PASCAL VOC and MS COCO ZSOD/FSOD datasets, AgentDet achieves strongly competitive performance with
state-of-the-art results in several settings.

