---
doc_type: short
full_text: sources/3212 - SG-LoRA - Semantic-guided LoRA Parameters Generation.md
---

# 3212. SG-LoRA: Semantic-guided LoRA Parameters Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SG-LoRA: Semantic-guided LoRA Parameters Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SG-LoRA_Semantic-guided_LoRA_Parameters_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SG-LoRA_Semantic-guided_LoRA_Parameters_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating new Low-Rank Adaptation (LoRA) weights from pre-trained LoRAs has demonstrated strong
generalization capabilities across various tasks, enabling the efficient transfer of AI models,
particularly on resource-constrained edges. However, previous studies either merge base LoRAs via
weighting coefficients or train a generative model under the closed-world assumption, limiting their
efficiency and flexibility in complex edge user cases. This challenge may further increase when
there are significant domain shifts between training and deployment. To this end, we propose
Semantic-Guided LoRA Parameter Generation (SG-LoRA), a tuning-free generative framework to
efficiently produce task-specific parameters for unseen tasks in a semantic-to-LoRA pipeline.
Concretely, SG-LoRA uses task descriptions as the semantic bridge, measuring their proximity to a
set of known expert tasks in a shared embedding space. Based on this semantic guidance, it models
the target task's LoRA parameter distribution to generate high-performing parameters for novel
tasks. SG-LoRA enables the real-time construction of LoRA models aligned with individual intents by
distilling knowledge from prominent LoRA experts, while also offering a privacy-preserving solution
for personalized model adaptation in a novel zero-shot open-world setting proposed in this work.
Extensive experiments on multiple challenging tasks confirm the superior performance and remarkable
adaptability of SG-LoRA. The code is attached in the supplementary material.

## Key concepts

- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3212 - SG-LoRA - Semantic-guided LoRA Parameters Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Miaoge, Chen, Yang, Rao, Zhijie, Jiang, Can, Wei, Kang, Guo, Jingcai

