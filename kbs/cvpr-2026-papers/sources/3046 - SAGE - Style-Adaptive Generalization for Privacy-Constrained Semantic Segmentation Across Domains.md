---
doc_type: source
venue: CVPR 2026
paper_index: 3046
---

# 3046. SAGE: Style-Adaptive Generalization for Privacy-Constrained Semantic Segmentation Across Domains

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SAGE_Style-Adaptive_Generalization_for_Privacy-Constrained_Semantic_Segmentation_Across_Domains_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SAGE_Style-Adaptive_Generalization_for_Privacy-Constrained_Semantic_Segmentation_Across_Domains_CVPR_2026_paper.pdf
- Authors: Li, Qingmei, Zhang, Yang, Zhang, Peifeng, Fu, Haohuan, Zheng, Juepeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3046 - SAGE - Style-Adaptive Generalization for Privacy-Constrained Semantic Segmentation Across Domains]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Domain generalization for semantic segmentation aims to mitigate the degradation in model
performance caused by domain shifts. However, in many real-world scenarios, we are unable to access
the model parameters and architectural details due to privacy concerns and security constraints.
Traditional fine-tuning or adaptation is hindered, leading to the demand for input-level strategies
that can enhance generalization without modifying model weights. To this end, we propose a
Style-Adaptive GEneralization framework (SAGE), which improves the generalization of frozen models
under privacy constraints. SAGE learns to synthesize visual prompts that implicitly align feature
distributions across styles instead of directly fine-tuning the backbone. Specifically, we first
utilize style transfer to construct a diverse style representation of the source domain, thereby
learning a set of style characteristics that can cover a wide range of visual features. Then, the
model adaptively fuses these style cues according to the visual context of each input, forming a
dynamic prompt that harmonizes the image appearance without touching the interior of the model.
Through this closed-loop design, SAGE effectively bridges the gap between frozen model invariance
and the diversity of unseen domains. Extensive experiments on five benchmark datasets demonstrate
that SAGE achieves competitive or superior performance compared to state-of-the-art methods under
privacy constraints and outperforms full fine-tuning baselines in all settings.

