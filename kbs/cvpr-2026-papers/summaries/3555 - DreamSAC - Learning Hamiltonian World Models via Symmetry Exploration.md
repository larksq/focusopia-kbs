---
doc_type: short
full_text: sources/3555 - DreamSAC - Learning Hamiltonian World Models via Symmetry Exploration.md
---

# 3555. DreamSAC: Learning Hamiltonian World Models via Symmetry Exploration

**Source type:** CVPR 2026 accepted paper
**Paper title:** DreamSAC: Learning Hamiltonian World Models via Symmetry Exploration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_DreamSAC_Learning_Hamiltonian_World_Models_via_Symmetry_Exploration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_DreamSAC_Learning_Hamiltonian_World_Models_via_Symmetry_Exploration_CVPR_2026_paper.pdf

## Abstract-backed summary

Learned world models excel at interpolative generalization but fail at extrapolative generalization
to novel physical properties. This limitation arises because they learn statistical correlations
rather than the environment's underlying generative rules, such as physical invariances and
conservation laws. We argue that learning these invariances is key to robust extrapolation. To
achieve this, we first introduce Symmetry Exploration, an unsupervised exploration strategy where an
agent is intrinsically motivated by a Hamiltonian-based curiosity bonus to actively probe and
challenge its understanding of conservation laws, thereby collecting physically informative data.
Second, we design a Hamiltonian-based world model that learns from the collected data, using a novel
self-supervised contrastive objective to identify the invariant physical state from raw,
view-dependent pixel observations. Our framework, DreamSAC, trained on this actively curated data,
significantly outperforms state-of-the-art baselines in 3D physics simulations on tasks requiring
extrapolation.

## Key concepts

- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3555 - DreamSAC - Learning Hamiltonian World Models via Symmetry Exploration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Jinzhou, Feng, Fan, Fu, Minghao, Lin, Wenjun, Yang, Jing, Huang, Biwei, Wang, Keze

