---
doc_type: short
full_text: sources/2349 - Bridging the Modality Gap in Compositional Zero-Shot Learning via Sparse Alignment and Unimodal Memory Bank.md
---

# 2349. Bridging the Modality Gap in Compositional Zero-Shot Learning via Sparse Alignment and Unimodal Memory Bank

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bridging the Modality Gap in Compositional Zero-Shot Learning via Sparse Alignment and Unimodal Memory Bank
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Bridging_the_Modality_Gap_in_Compositional_Zero-Shot_Learning_via_Sparse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Bridging_the_Modality_Gap_in_Compositional_Zero-Shot_Learning_via_Sparse_CVPR_2026_paper.pdf

## Abstract-backed summary

Compositional Zero-Shot Learning (CZSL) aims to recognize unseen attribute-object compositions with
learned primitives (attribute and object) knowledge from seen compositions. While previous
approaches gain their notable performance through the powerful cross-modal alignment of CLIP, they
often overlook the modality gap, an inherent constraint stemming from information-imbalanced
training data. In this work, we propose SAM, a novel \underline \text S parse \underline \text A
lignment and Unimoal \underline \text M emory Bank to effectively bridging modality gap for CZSL.
Specifically, we conduct sparse alignment that links textual representations directly to their
semantically pertinent visual patches. This direct linking serves to prune redundant visual data and
counter the information imbalance in image-text pairs. Subsequently, with the sparsely aligned
visual information as its guidance, the visual adaptive condensation module adaptively fuses these
critical cues into a unified representation. Finally, we introduce a dynamically updated memory bank
that stores samples from both seen and unseen compositions. This bank serves a dual purpose: it
bypasses the modality gap through visual-only classification and concurrently strengthens
generalization to unseen compositions. Experiments on three benchmarks demonstrate that our method
gains significant improvements over CLIP-based methods under closed-world and open-world settings.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/2349 - Bridging the Modality Gap in Compositional Zero-Shot Learning via Sparse Alignment and Unimodal Memory Bank]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yang, Chi, Zhixiang, Yan, Xudong, Wang, Yang, Feng, Songhe

