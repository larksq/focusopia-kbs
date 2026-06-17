---
doc_type: short
full_text: sources/1059 - CADFS - A Big CAD Program Dataset and Framework for Computer-Aided Design with Large Language Models.md
---

# 1059. CADFS: A Big CAD Program Dataset and Framework for Computer-Aided Design with Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** CADFS: A Big CAD Program Dataset and Framework for Computer-Aided Design with Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pyatov_CADFS_A_Big_CAD_Program_Dataset_and_Framework_for_Computer-Aided_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pyatov_CADFS_A_Big_CAD_Program_Dataset_and_Framework_for_Computer-Aided_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce CADFS, a data-centric framework that enables large vision-language models to generate
complex CAD design histories. Existing generative CAD systems are restricted to sketch-extrude
operations due to simplified representations and limited datasets. We address this by introducing a
FeatureScript-based representation and constructing a dataset of 450k real-world CAD models spanning
15 modeling operations. We obtain the dataset via a new pipeline that reconstructs clean, executable
FeatureScript programs and provides multimodal annotations. Fine-tuning a VLM on this representation
yields state-of-the-art results in text-conditioned CAD generation and image-based reconstruction,
producing more accurate, diverse, and feature-rich designs than prior frameworks. Ablations show
that each individual component of our framework, i.e., the FeatureScript representation, the
extended operation set, and representation-aligned textual descriptions, significantly improves
performance. Our framework substantially broadens the complexity and realism achievable in
generative CAD. The CADFS framework and the new dataset are available at
https://voyleg.github.io/cadfs/.

## Key concepts

- [[concepts/cad-modeling|CAD Modeling]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1059 - CADFS - A Big CAD Program Dataset and Framework for Computer-Aided Design with Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pyatov, Vladislav, Bobrovskikh, Gleb, Galochkin, Saveliy, Boldyrev, Nikita, Voynov, Oleg, Filippov, Alexander, Ferrer, Gonzalo, Wonka, Peter, Burnaev, Evgeny

