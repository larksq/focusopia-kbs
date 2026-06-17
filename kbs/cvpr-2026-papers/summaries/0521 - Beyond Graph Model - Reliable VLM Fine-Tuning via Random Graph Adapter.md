---
doc_type: short
full_text: sources/0521 - Beyond Graph Model - Reliable VLM Fine-Tuning via Random Graph Adapter.md
---

# 0521. Beyond Graph Model: Reliable VLM Fine-Tuning via Random Graph Adapter

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Graph Model: Reliable VLM Fine-Tuning via Random Graph Adapter
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Beyond_Graph_Model_Reliable_VLM_Fine-Tuning_via_Random_Graph_Adapter_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Beyond_Graph_Model_Reliable_VLM_Fine-Tuning_via_Random_Graph_Adapter_CVPR_2026_paper.pdf

## Abstract-backed summary

Textual adapter-based tuning methods have shown significant potential in transferring knowledge from
pre-trained Vision-Language Models (VLMs) to downstream tasks. Existing works generally employ the
deterministic textual feature adapter to refine each category textual representation. However, due
to inherent factors such as different attributes and contexts, there exists significant diversity in
textual descriptions for each category. Such description diversity offers rich discriminative
semantic knowledge that can benefit downstream visual learning tasks. Obviously, the traditional
deterministic adapter model cannot adequately capture this varied semantic information. Also, it is
desirable to exploit the inter-class relationships in VLM adapter. To address these issues, we
propose to exploit random graph model into VLM adapter and develop a novel Vertex Random Graph
Adapter (VRGAdapter). VRGAdapter first models the inherent diverse descriptions of each category and
inter-class relationships of different categories simultaneously by leveraging a Vertex Random
Knowledge Graph (VRKG) model. Then, it employs probabilistic message propagation on VRKG to learn
context-aware distribution representation for each class node. Finally, it adopts a reparameterized
sampling function to achieve textual adapter learning. Note that, VRGAdapter provides a more general
adapter solution that encompasses traditional graph-based adapter as a special case. In addition, to
enable more robust performance for downstream tasks, we also introduce a new Uncertainty-guided
Multi-branch Fusion (UMF) scheme that dynamically integrates multiple pre-trained models for
ensemble prediction. Extensive experiments on multiple benchmark datasets demonstrate the
effectiveness of our approach.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0521 - Beyond Graph Model - Reliable VLM Fine-Tuning via Random Graph Adapter]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Bo, Ze, Xueyang, Wang, Beibei, Wang, Xixi, Wan, Xixi, Luo, Bin

