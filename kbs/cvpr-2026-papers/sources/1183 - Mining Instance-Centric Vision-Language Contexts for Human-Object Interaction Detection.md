---
doc_type: source
venue: CVPR 2026
paper_index: 1183
---

# 1183. Mining Instance-Centric Vision-Language Contexts for Human-Object Interaction Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Seo_Mining_Instance-Centric_Vision-Language_Contexts_for_Human-Object_Interaction_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Seo_Mining_Instance-Centric_Vision-Language_Contexts_for_Human-Object_Interaction_Detection_CVPR_2026_paper.pdf
- Authors: Seo, Soo Won, Lee, KyungChae, Cho, Hyungchan, Son, Taein, Cho, Nam Ik, Choi, Jun Won
- Local PDF: not downloaded

## Linked summary

- [[summaries/1183 - Mining Instance-Centric Vision-Language Contexts for Human-Object Interaction Detection]]

## Concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Human-Object Interaction (HOI) detection aims to localize human-object pairs and classify their
interactions from a single image, a task that demands strong visual understanding and nuanced
contextual reasoning. Recent approaches have leveraged Vision-Language Models (VLMs) to introduce
semantic priors, significantly improving HOI detection performance. However, existing methods often
fail to fully capitalize on the diverse contextual cues distributed across the entire scene. To
overcome these limitations, we propose the Instance-centric Context Mining Network (InCoM-Net)--a
novel framework that effectively integrates rich semantic knowledge extracted from VLMs with
instance-specific features produced by an object detector. This design enables deeper interaction
reasoning by modeling relationships not only within each detected instance but also across instances
and their surrounding scene context. InCoM-Net comprises two core components: Instance-centric
Context Refinement (ICR), which separately extracts intra-instance, inter-instance, and global
contextual cues from VLM-derived features, and Progressive Context Aggregation (ProCA), which
iteratively fuses these multi-context features with instance-level detector features to support
high-level HOI reasoning. Extensive experiments on the HICO-DET and V-COCO benchmarks show that
InCoM-Net achieves state-of-the-art performance, surpassing previous HOI detection methods. Code is
available at https://github.com/nowuss/InCoM-Net.

