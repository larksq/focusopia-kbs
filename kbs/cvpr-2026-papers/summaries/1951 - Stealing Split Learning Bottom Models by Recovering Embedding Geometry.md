---
doc_type: short
full_text: sources/1951 - Stealing Split Learning Bottom Models by Recovering Embedding Geometry.md
---

# 1951. Stealing Split Learning Bottom Models by Recovering Embedding Geometry

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stealing Split Learning Bottom Models by Recovering Embedding Geometry
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Stealing_Split_Learning_Bottom_Models_by_Recovering_Embedding_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Stealing_Split_Learning_Bottom_Models_by_Recovering_Embedding_Geometry_CVPR_2026_paper.pdf

## Abstract-backed summary

Vertical federated learning (VFL) trains models by splitting computation across clients and a server
that only exchange intermediate embeddings. Recent work shows that a server even if
honest-but-curious can steal a client's bottom model by querying the system and regressing on the
returned embeddings, and in response, defenses perturb or decouple the embedding channel. We show
these defenses remain vulnerable. We propose VENOM, a geometry-aware stealing attack. VENOM first
learns a contrastive space over server-observed embeddings, then builds a neighborhood graph and
trains a surrogate bottom model to match targets and respect local geometry via a neighbor-matching
loss alongside pointwise and feature-shape alignment. This strategy preserves the relational
structure that defenses fail to erase, effectively recoupling the embeddings produced by
multi-branch and noise-based defenses. Across six datasets, VENOM consistently outperforms standard
stealing methods under no defense and multiple defenses, and remains effective with
out-of-distribution (OOD) auxiliary data.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/federated-learning|Federated Learning]]

## Source note

- [[sources/1951 - Stealing Split Learning Bottom Models by Recovering Embedding Geometry]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Qinbo, Shi, Yanhang, Zhang, Ziyi, Wang, Hao, Zhang, Sai Qian, Li, Jian

