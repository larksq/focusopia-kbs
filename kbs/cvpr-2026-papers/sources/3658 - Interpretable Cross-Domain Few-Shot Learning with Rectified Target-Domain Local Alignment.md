---
doc_type: source
venue: CVPR 2026
paper_index: 3658
---

# 3658. Interpretable Cross-Domain Few-Shot Learning with Rectified Target-Domain Local Alignment

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Interpretable_Cross-Domain_Few-Shot_Learning_with_Rectified_Target-Domain_Local_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Interpretable_Cross-Domain_Few-Shot_Learning_with_Rectified_Target-Domain_Local_Alignment_CVPR_2026_paper.pdf
- Authors: Zhao, Yaze, Zou, Yixiong, Li, Yuhua, Li, Ruixuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/3658 - Interpretable Cross-Domain Few-Shot Learning with Rectified Target-Domain Local Alignment]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Cross-Domain Few-Shot Learning (CDFSL) adapts models trained with large-scale general data (source
domain) to downstream target domains with only scarce training data, where the research on
vision-language models (e.g., CLIP) is still in the early stages. Typical downstream domains, such
as medical diagnosis, require fine-grained visual cues for interpretable recognition, but we find
that current fine-tuned CLIP models can hardly focus on these cues, albeit they can roughly focus on
important regions in source domains. Although current works have demonstrated CLIP's shortcomings in
capturing local subtle patterns, in this paper, we find that **the domain gap and scarce training
data further exacerbate such shortcomings, much more than that of holistic patterns**, which we call
the local misalignment problem in CLIP-based CDFSL. To address this problem, due to the lack of
supervision in aligning local visual features and text semantics, we turn to self-supervision
information. Inspired by the translation task, we propose the CC-CDFSL method with cycle
consistency, which translates local visual features into text features and then translates them back
into visual features (and vice versa), and constrains the original features close to the translated
back features.To reduce the noise imported by richer information in the visual modality, we further
propose a Semantic Anchor mechanism, which first augments visual features to provide a larger corpus
for the text-to-image mapping, and then shrinks the image features to filter out irrelevant
image-to-text mapping. Extensive experiments on various benchmarks, backbones, and fine-tuning
methods show we can (1) effectively improve the local vision-language alignment, (2) enhance the
interpretability of learned patterns and model decisions by visualizing patches, and (3) achieve
state-of-the-art performance. Our codes will be released.

