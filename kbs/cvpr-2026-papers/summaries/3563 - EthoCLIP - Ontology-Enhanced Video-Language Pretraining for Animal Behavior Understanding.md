---
doc_type: short
full_text: sources/3563 - EthoCLIP - Ontology-Enhanced Video-Language Pretraining for Animal Behavior Understanding.md
---

# 3563. EthoCLIP: Ontology-Enhanced Video-Language Pretraining for Animal Behavior Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** EthoCLIP: Ontology-Enhanced Video-Language Pretraining for Animal Behavior Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jing_EthoCLIP_Ontology-Enhanced_Video-Language_Pretraining_for_Animal_Behavior_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jing_EthoCLIP_Ontology-Enhanced_Video-Language_Pretraining_for_Animal_Behavior_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) have achieved remarkable success across numerous domains, yet they lag
significantly in animal behavior understanding due to severe data scarcity. Annotated animal
behavior videos are prohibitively expensive and time-consuming to collect, requiring domain
expertise and controlled observation conditions. To address this challenge, we leverage structured
domain knowledge as an inductive bias from the Neuro Behavior Ontology (NBO), which provides
professional annotations, hierarchical behavior structures, and comprehensive semantic coverage. We
construct AnimalBand, an NBO-consistent dataset integrating 74,671 videos across multiple species
and behaviors with semantic standardization and extended knowledge. Based on this resource, we
present EthoCLIP, an ontology-enhanced vision-language contrastive learning framework that embeds
ontology semantics through an ontology-aware graph module to capture hierarchical relationships
among behaviors and learn structured semantic dependencies. Incorporating ontological information
reduces reliance on purely data-driven learning, thereby alleviating needs for large-scale datasets.
Extensive experiments validate both our dataset and method. Results demonstrate that EthoCLIP
pretrained on AnimalBand substantially improves behavior recognition accuracy and transfer learning
performance across diverse benchmarks, confirming that ontology-driven semantic enrichment
effectively mitigates data scarcity in animal behavior understanding. Our data and code will be
released at https://github.com/PRIS-CV/AnimalBand.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3563 - EthoCLIP - Ontology-Enhanced Video-Language Pretraining for Animal Behavior Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jing, Yinuo, Wu, Jinyan, Yang, Zixi, Liang, Kongming, Zhu, Xiatian, Ma, Zhanyu

