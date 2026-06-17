---
doc_type: short
full_text: sources/1183 - Mining Instance-Centric Vision-Language Contexts for Human-Object Interaction Detection.md
---

# 1183. Mining Instance-Centric Vision-Language Contexts for Human-Object Interaction Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mining Instance-Centric Vision-Language Contexts for Human-Object Interaction Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Seo_Mining_Instance-Centric_Vision-Language_Contexts_for_Human-Object_Interaction_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Seo_Mining_Instance-Centric_Vision-Language_Contexts_for_Human-Object_Interaction_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1183 - Mining Instance-Centric Vision-Language Contexts for Human-Object Interaction Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Seo, Soo Won, Lee, KyungChae, Cho, Hyungchan, Son, Taein, Cho, Nam Ik, Choi, Jun Won

