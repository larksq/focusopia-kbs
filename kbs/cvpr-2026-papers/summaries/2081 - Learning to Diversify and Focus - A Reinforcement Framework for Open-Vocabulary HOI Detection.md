---
doc_type: short
full_text: sources/2081 - Learning to Diversify and Focus - A Reinforcement Framework for Open-Vocabulary HOI Detection.md
---

# 2081. Learning to Diversify and Focus: A Reinforcement Framework for Open-Vocabulary HOI Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Diversify and Focus: A Reinforcement Framework for Open-Vocabulary HOI Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Learning_to_Diversify_and_Focus_A_Reinforcement_Framework_for_Open-Vocabulary_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Learning_to_Diversify_and_Focus_A_Reinforcement_Framework_for_Open-Vocabulary_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-Vocabulary Human-Object Interaction (OV-HOI) detection aims to recognize novel HOI categories
beyond the training set. Existing OV-HOI detection approaches typically leverage CLIP to extract
global visual representations and perform cross-attention between learnable queries and global
features to localize human-object pairs. However, such one-stage paradigms tend to overfit seen
interactions, limiting their generalization to unseen categories, while the coarse spatial awareness
of CLIP also hinders the localization of fine-grained interaction cues. To address these issues, we
propose a novel Semantic-Diversified and Interaction-Focused framework (SD-IF), which integrates
reinforcement-guided adaptive optimization to jointly enhance semantic generalization and spatial
discrimination. Specifically, we introduce a Semantic Diversification (SD) module that applies
reinforcement-driven stochastic semantic perturbations and dual-level semantic exploration,
expanding the semantic coverage of queries while maintaining visual coherence and effectively
encouraging exploration beyond the seen semantic clusters. Furthermore, we design an Interaction
Focusing (IF) module that formulates an actor-critic optimization scheme to adaptively refine
attention distributions based on detection features and interaction representations, guided by a
hybrid reward combining spatial focusing and semantic consistency. Extensive experiments on two
standard benchmarks demonstrate the effectiveness of our SD-IF.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/2081 - Learning to Diversify and Focus - A Reinforcement Framework for Open-Vocabulary HOI Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yongchao, Liu, Jiawei, Wang, Junfeng, Tao, Sen, Jiang, Na, Zha, Zheng-Jun

