---
doc_type: source
venue: CVPR 2026
paper_index: 3982
---

# 3982. CryoHype: Reconstructing a thousand cryo-EM structures with transformer-based hypernetworks

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_CryoHype_Reconstructing_a_thousand_cryo-EM_structures_with_transformer-based_hypernetworks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_CryoHype_Reconstructing_a_thousand_cryo-EM_structures_with_transformer-based_hypernetworks_CVPR_2026_paper.pdf
- Authors: Gu, Jeffrey, Jeon, Minkyu, Ma, Ambri, Yeung-Levy, Serena, Zhong, Ellen D.
- Local PDF: not downloaded

## Linked summary

- [[summaries/3982 - CryoHype - Reconstructing a thousand cryo-EM structures with transformer-based hypernetworks]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Cryo-electron microscopy (cryo-EM) is an indispensable technique for determining the 3D structures
of dynamic biomolecular complexes. While typically applied to image a single molecular species,
cryo-EM holds great potential for structure determination of many targets simultaneously in a
high-throughput fashion. However, existing methods typically focus on modeling conformational
heterogeneity within a single or very few structures and are not designed to resolve compositional
heterogeneity arising from mixtures of many distinct molecular species. To address this challenge,
we propose CryoHype, a transformer-based hypernetwork for cryo-EM reconstruction that dynamically
adjusts the weights of an implicit neural representation based on the input structure. Using
CryoHype, we successfully reconstruct 1,000 distinct structures from cryo-EM imaging in the
fixed-pose setting without any pre-existing knowledge of the structures present, which is beyond the
capabilities of any existing algorithm.

