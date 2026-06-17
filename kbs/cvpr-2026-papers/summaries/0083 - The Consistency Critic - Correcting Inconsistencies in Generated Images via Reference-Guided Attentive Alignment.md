---
doc_type: short
full_text: sources/0083 - The Consistency Critic - Correcting Inconsistencies in Generated Images via Reference-Guided Attentive Alignment.md
---

# 0083. The Consistency Critic: Correcting Inconsistencies in Generated Images via Reference-Guided Attentive Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Consistency Critic: Correcting Inconsistencies in Generated Images via Reference-Guided Attentive Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ouyang_The_Consistency_Critic_Correcting_Inconsistencies_in_Generated_Images_via_Reference-Guided_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ouyang_The_Consistency_Critic_Correcting_Inconsistencies_in_Generated_Images_via_Reference-Guided_CVPR_2026_paper.pdf

## Abstract-backed summary

Previous works have explored various customized generation tasks given a reference image, but they
still face limitations in generating consistent fine-grained details. In this paper, our aim is to
solve the inconsistency problem of generated images by applying a reference-guided post-editing
approach and present our ImageCritic. We first construct a dataset of reference-degraded-target
triplets obtained via VLM-based selection and explicit degradation, which effectively simulates the
common inaccuracies or inconsistencies observed in existing generation models. Furthermore, building
on a thorough examination of the model's attention mechanisms and intrinsic representations, we
accordingly devise an attention alignment loss and a detail encoder to precisely rectify
inconsistencies. ImageCritic can be integrated into an agent framework to automatically detect
inconsistencies and correct them with multi-round and local editing in complex scenarios. Extensive
experiments demonstrate that ImageCritic can effectively resolve detail-related issues in various
customized generation scenarios, providing significant improvements over existing methods.

## Key concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/0083 - The Consistency Critic - Correcting Inconsistencies in Generated Images via Reference-Guided Attentive Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ouyang, Ziheng, Song, Yiren, Liu, Yaoli, Zhu, Shihao, Hou, Qibin, Cheng, Ming-Ming, Shou, Mike Zheng

