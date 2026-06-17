---
doc_type: short
full_text: sources/0855 - Neural Differentiation in Deep Networks - A Theoretical Framework for Expressivity and Representational Diversity.md
---

# 0855. Neural Differentiation in Deep Networks: A Theoretical Framework for Expressivity and Representational Diversity

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neural Differentiation in Deep Networks: A Theoretical Framework for Expressivity and Representational Diversity
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Neural_Differentiation_in_Deep_Networks_A_Theoretical_Framework_for_Expressivity_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Neural_Differentiation_in_Deep_Networks_A_Theoretical_Framework_for_Expressivity_CVPR_2026_paper.pdf

## Abstract-backed summary

We begin by developing a mathematical framework of neural differentiation, formulated at the level
of individual neurons. This framework formalizes the principle that each neuron should acquire a
distinct representational role within the network, thereby avoiding redundancy and maximizing
collective expressivity. Differentiation is quantified through the Neural Differentiation Index
(NDI), a loss-aware measure that characterizes neuron significance from geometric, informational,
and curvature-based perspectives within a unified framework. The NDI enables a rigorous
characterization of how strongly a neuron diverges from its peers in both function and importance,
and supports theoretical guarantees: we establish formal bounds on the error increase under
NDI-guided elimination, thereby providing provable safety margins for network compression. Building
on this foundation, we introduce Neural Differentiation Pruning (NDP) as a practical instantiation.
NDP leverages NDI to perform adaptive, training-time neuron sparsification, followed by targeted
fine-tuning, guiding networks toward compact yet highly differentiated backbones. Although the
terminology draws loose intuition from biological differentiation, the framework is fully
mathematical and architecture-agnostic. Experiments on modern vision benchmarks and architectures
show that NDP achieves substantial structured sparsity while maintaining--or even
improving--accuracy and robustness, underscoring the practical impact of the differentiation
framework.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/0855 - Neural Differentiation in Deep Networks - A Theoretical Framework for Expressivity and Representational Diversity]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Boyuan, Jiang, Richard

