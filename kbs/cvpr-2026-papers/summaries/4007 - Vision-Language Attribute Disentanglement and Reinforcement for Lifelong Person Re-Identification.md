---
doc_type: short
full_text: sources/4007 - Vision-Language Attribute Disentanglement and Reinforcement for Lifelong Person Re-Identification.md
---

# 4007. Vision-Language Attribute Disentanglement and Reinforcement for Lifelong Person Re-Identification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Vision-Language Attribute Disentanglement and Reinforcement for Lifelong Person Re-Identification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Vision-Language_Attribute_Disentanglement_and_Reinforcement_for_Lifelong_Person_Re-Identification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Vision-Language_Attribute_Disentanglement_and_Reinforcement_for_Lifelong_Person_Re-Identification_CVPR_2026_paper.pdf

## Abstract-backed summary

Lifelong person re-identification (LReID) aims to learn from varying domains to obtain a unified
person retrieval model. Existing LReID approaches typically focus on learning from scratch or a
visual classification-pretrained model, while the Vision-Language Model (VLM) has shown
generalizable knowledge in a variety of tasks. Although existing methods can be directly adapted to
the VLM, since they only consider global-aware learning, the fine-grained attribute knowledge is
underleveraged, leading to limited acquisition and anti-forgetting capacity. To address this
problem, we introduce a novel VLM-driven LReID approach named Vision-Language Attribute
Disentanglement and Reinforcement (VLADR). Our key idea is to explicitly model the universally
shared human attributes to improve inter-domain knowledge transfer, thereby effectively utilizing
historical knowledge to reinforce new knowledge learning and alleviate forgetting. Specifically,
VLADR includes a Multi-grain Text Attribute Disentanglement mechanism that mines the global and
diverse local text attributes of an image. Then, an Inter-domain Cross-modal Attribute Reinforcement
scheme is developed, which introduces cross-modal attribute alignment to guide visual attribute
extraction and adopts inter-domain attribute alignment to achieve fine-grained knowledge transfer.
Experimental results demonstrate that our VLADR outperforms the state-of-the-art methods by
1.9%-2.2% and 2.1%-2.5% on anti-forgetting and generalization capacity. Our source code is available
at https://github.com/zhoujiahuan1991/CVPR2026-VLADR

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/person-re-identification|Person Re-Identification]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/4007 - Vision-Language Attribute Disentanglement and Reinforcement for Lifelong Person Re-Identification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Kunlun, Cheng, Haotong, Li, Jiangmeng, Zou, Xu, Zhou, Jiahuan

