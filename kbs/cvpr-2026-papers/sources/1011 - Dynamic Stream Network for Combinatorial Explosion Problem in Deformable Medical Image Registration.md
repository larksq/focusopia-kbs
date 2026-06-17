---
doc_type: source
venue: CVPR 2026
paper_index: 1011
---

# 1011. Dynamic Stream Network for Combinatorial Explosion Problem in Deformable Medical Image Registration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bi_Dynamic_Stream_Network_for_Combinatorial_Explosion_Problem_in_Deformable_Medical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bi_Dynamic_Stream_Network_for_Combinatorial_Explosion_Problem_in_Deformable_Medical_CVPR_2026_paper.pdf
- Authors: Bi, Shaochen, He, Yuting, Wang, Weiming, Chen, Hao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1011 - Dynamic Stream Network for Combinatorial Explosion Problem in Deformable Medical Image Registration]]

## Concepts

- [[concepts/multimodal-image-registration|Multimodal Image Registration]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Abstract

Combinatorial explosion problem caused by dual inputs presents a critical challenge in Deformable
Medical Image Registration (DMIR). Since DMIR processes two images simultaneously as input, the
combination relationships between features grow exponentially, ultimately the model considers more
irrelevant features during the feature modeling process. Introducing dynamics in the receptive
fields and weights of the network enables the model to eliminate the irrelevant features combination
and model the potential feature combination relationships. In this paper, we propose the Dynamic
Stream Network (DySNet), which enables the receptive fields and weights to be dynamically adjusted.
This ultimately enables the model to ignore irrelevant feature combinations and model the potential
feature relationships. With two key innovations: 1) Adaptive Stream Basin (AdSB) module dynamically
adjusts the shape of the receptive field, thereby enabling the model to focus on the highly
correlated feature relationships. 2) Dynamic Stream Attention (DySA) mechanism generates dynamic
weights to search for more valuable feature relationships. Extensive experiments have shown that
DySNet consistently outperforms the most advanced DMIR methods, highlighting its outstanding
generalization ability. Our code is released on the website: https://github.com/ShaochenBi/DySNet.

