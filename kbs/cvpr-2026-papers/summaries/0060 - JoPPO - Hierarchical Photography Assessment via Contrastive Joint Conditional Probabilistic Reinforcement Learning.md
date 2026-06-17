---
doc_type: short
full_text: sources/0060 - JoPPO - Hierarchical Photography Assessment via Contrastive Joint Conditional Probabilistic Reinforcement Learning.md
---

# 0060. JoPPO: Hierarchical Photography Assessment via Contrastive Joint Conditional Probabilistic Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** JoPPO: Hierarchical Photography Assessment via Contrastive Joint Conditional Probabilistic Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_JoPPO_Hierarchical_Photography_Assessment_via_Contrastive_Joint_Conditional_Probabilistic_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_JoPPO_Hierarchical_Photography_Assessment_via_Contrastive_Joint_Conditional_Probabilistic_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

With the advancement of Vision-Language Models (VLMs), employing VLM-as-a-Judge for visual
evaluation has become a widely adopted metric in vision research. However, existing VLM-as-a-Judge
approaches suffer from biased scoring outcomes with low discrimination and lack the capacity for
unified multi-attribute compositional assessment. To address these limitations, we propose a novel
training paradigm, termed JoPPO (**Jo**int **P**robabilistic **P**olicy **O**ptimization) that
enables the VLMs to learn ranking under compositional assessment constraints. We evaluate the JoPPO
on image aesthetics as a testbed, a task requiring nuanced understanding of multiple attributes
including composition, lighting, color and geometry. Training follows two stages: (1) Supervised
Fine-Tuning (SFT) on synthetic composition dataset provided by automated data generation pipeline to
instill compositional priors; and (2) Contrastive Joint Conditional Probabilistic Reinforcement
Learning: building upon the GRPO algorithm, we introduce JoPPO, which compute reward based on the
expected win rate of total scores derived from the conditional distribution of fine-grained
attribute scores within batches, effectively enhancing the model's discriminative ability in
composite evaluation. Across standard aesthetic benchmarks, our method achieves consistent
improvements in ranking consistency, demonstrating strong zero-shot generalization.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0060 - JoPPO - Hierarchical Photography Assessment via Contrastive Joint Conditional Probabilistic Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yifan, Wang, Juntuo, Qiao, Yuming, Zhang, Xudong, Yu, Chunyang, Li, Yan, Lin, Xiao, Luo, Liang, Meng, Dan

