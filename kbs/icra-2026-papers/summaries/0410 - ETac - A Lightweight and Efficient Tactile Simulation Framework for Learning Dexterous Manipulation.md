---
doc_type: short
full_text: sources/0410 - ETac - A Lightweight and Efficient Tactile Simulation Framework for Learning Dexterous Manipulation.md
---

# 0410. ETac: A Lightweight and Efficient Tactile Simulation Framework for Learning Dexterous Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ETac: A Lightweight and Efficient Tactile Simulation Framework for Learning Dexterous Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.20295v1
- PDF: https://arxiv.org/pdf/2604.20295v1

## Abstract-backed summary

Tactile sensors are increasingly integrated into dexterous robotic manipulators to enhance contact
perception. However, learning manipulation policies that rely on tactile sensing remains
challenging, primarily due to the trade-off between fidelity and computational cost of soft-body
simulations. To address this, we present ETac, a tactile simulation framework that models
elastomeric soft-body interactions with both high fidelity and efficiency. ETac employs a
lightweight data-driven deformation propagation model to capture soft-body contact dynamics,
achieving high simulation quality and boosting efficiency that enables large-scale policy training.
When serving as the simulation backend, ETac produces surface deformation estimates comparable to
FEM and demonstrates applicability for modeling real tactile sensors. Then, we showcase its
capability in training a blind grasping policy that leverages large-area tactile feedback to
manipulate diverse objects. Running on a single RTX 4090 GPU, ETac supports reinforcement learning
across 4,096 parallel environments, achieving a total throughput of 869 FPS. The resulting policy
reaches an average success rate of 84.45% across four object types, underscoring ETac's potential to
make tactile-based skill learning both efficient and scalable.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/manipulation-policies|Manipulation Policies]]

## Source note

- [[sources/0410 - ETac - A Lightweight and Efficient Tactile Simulation Framework for Learning Dexterous Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhe Xu, Feiyu Zhao, Xiyan Huang, Chenxi Xiao

