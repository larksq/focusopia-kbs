---
doc_type: source
venue: CVPR 2026
paper_index: 945
---

# 0945. Anti-Degradation Lifelong Multi-View Clustering

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Anti-Degradation_Lifelong_Multi-View_Clustering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Anti-Degradation_Lifelong_Multi-View_Clustering_CVPR_2026_paper.pdf
- Authors: Li, Xingfeng, Pan, Hao, Yuan, Honglin, Sun, Yuan, Zhao, Xujian, Lin, Jiaqi, Ren, Zhenwen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0945 - Anti-Degradation Lifelong Multi-View Clustering]]

## Concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

In real-world scenarios, new views are continuously collected over time, forming a dynamic view
stream. To handle such evolving data, a lifelong multi-view clustering framework is needed instead
of a static model. However, large discrepancies across views make it challenging to learn new
knowledge while preserving previously acquired information. There are few methods use consistency
alignment or knowledge distillation to align new knowledge with old ones. However, these strategies
cannot fundamentally prevent knowledge degradation, since new knowledge inevitably interferes with
the learned representation space. To overcome this limitation, we propose a new Anti-degradation
Lifelong Multi-view Clustering (ALMC) framework. Specifically, we innovatively propose a
null-space-projection knowledge base anti-degradation technique, which ensures that new knowledge
updates to the model only occur in directions orthogonal to the retained knowledge, thus preventing
catastrophic forgetting of knowledge and degradation of clustering performance, and provides
theoretical proof for this. Extensive experiments on multiple multi-view benchmark datasets
demonstrate superior performance in multi-view clustering.

