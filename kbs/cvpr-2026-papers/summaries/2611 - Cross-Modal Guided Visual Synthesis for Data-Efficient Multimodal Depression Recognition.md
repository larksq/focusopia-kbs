---
doc_type: short
full_text: sources/2611 - Cross-Modal Guided Visual Synthesis for Data-Efficient Multimodal Depression Recognition.md
---

# 2611. Cross-Modal Guided Visual Synthesis for Data-Efficient Multimodal Depression Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-Modal Guided Visual Synthesis for Data-Efficient Multimodal Depression Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Cross-Modal_Guided_Visual_Synthesis_for_Data-Efficient_Multimodal_Depression_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Cross-Modal_Guided_Visual_Synthesis_for_Data-Efficient_Multimodal_Depression_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

The performance of multimodal learning systems, particularly in high-stakes domains like automated
depression recognition, is fundamentally constrained by the challenge of learning robust visual
representations from limited and complex clinical data. To overcome this, we introduce Cross-Modal
Guided Visual Synthesis (CMG-VS), a novel training framework that internally enhances the learning
process by synthesizing new, task-relevant visual features. At its core, CMG-VS leverages the rich
context from audio and text modalities to guide a conditional generative model. This model learns
the intricate mapping from speech and language to visual expression, generating a diverse manifold
of plausible visual behaviors to enrich the training distribution. Crucially, this synthesis is not
a separate pre-processing step. Through a task-guided joint optimization scheme, the generative
process is dynamically steered by the downstream multimodal recognizer's performance. This
closed-loop feedback mechanism ensures the synthesized visual features are optimized to be maximally
discriminative for the recognition task, rather than merely realistic. Comprehensive experiments on
the widely-used DAIC-WOZ and E-DAIC benchmark datasets demonstrate that CMG-VS significantly
outperforms existing state-of-the-art methods across all standard regression and classification
metrics. Ablation studies further validate that our task-guided synthesis is the key driver of this
performance gain, proving its effectiveness as a new paradigm for robust multimodal representation
learning.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2611 - Cross-Modal Guided Visual Synthesis for Data-Efficient Multimodal Depression Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Shanliang, Wang, Xiaoxiao

