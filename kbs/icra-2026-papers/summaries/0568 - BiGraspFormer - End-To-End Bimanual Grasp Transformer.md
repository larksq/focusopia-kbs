---
doc_type: short
full_text: sources/0568 - BiGraspFormer - End-To-End Bimanual Grasp Transformer.md
---

# 0568. BiGraspFormer: End-To-End Bimanual Grasp Transformer

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** BiGraspFormer: End-To-End Bimanual Grasp Transformer
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.19142v2
- PDF: https://arxiv.org/pdf/2509.19142v2

## Abstract-backed summary

Bimanual grasping is essential for robots to handle large and complex objects. However, existing
methods either focus solely on single-arm grasping or employ separate grasp generation and bimanual
evaluation stages, leading to coordination problems including collision risks and unbalanced force
distribution. To address these limitations, we propose BiGraspFormer, a unified end-to-end
transformer framework that directly generates coordinated bimanual grasps from object point clouds.
Our key idea is the Single-Guided Bimanual (SGB) strategy, which first generates diverse single
grasp candidates using a transformer decoder, then leverages their learned features through
specialized attention mechanisms to jointly predict bimanual poses and quality scores. This
conditioning strategy reduces the complexity of the 12-DoF search space while ensuring coordinated
bimanual manipulation. Comprehensive simulation experiments and real-world validation demonstrate
that BiGraspFormer consistently outperforms existing methods while maintaining efficient inference
speed (<0.05s), confirming the effectiveness of our framework. Code and supplementary materials are
available at https://sites.google.com/view/bigraspformer

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/end-effector|End Effector]]
- [[concepts/end-end|End End]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/0568 - BiGraspFormer - End-To-End Bimanual Grasp Transformer]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Kangmin Kim, Seunghyeok Back, Geonhyup Lee, Sangbeom Lee, Sangjun Noh, Kyoobin Lee

