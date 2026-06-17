---
doc_type: short
full_text: sources/3219 - Fixed Anchors Are Not Enough - Dynamic Retrieval and Persistent Homology for Dataset Distillation.md
---

# 3219. Fixed Anchors Are Not Enough: Dynamic Retrieval and Persistent Homology for Dataset Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fixed Anchors Are Not Enough: Dynamic Retrieval and Persistent Homology for Dataset Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Fixed_Anchors_Are_Not_Enough_Dynamic_Retrieval_and_Persistent_Homology_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Fixed_Anchors_Are_Not_Enough_Dynamic_Retrieval_and_Persistent_Homology_CVPR_2026_paper.pdf

## Abstract-backed summary

Decoupled dataset distillation (DD) compresses large corpora into a few synthetic images by matching
a frozen teacher's statistics. However, current residual-matching pipelines rely on static real
patches, creating a fit-complexity gap and a pull-to-anchor effect that reduce intra-class diversity
and hurt generalization. To address these issues, we introduce RETA--a Retrieval and Topology
Alignment framework for decoupled DD. First, Dynamic Retrieval Connection (DRC) selects a real patch
from a prebuilt pool by minimizing a fit-complexity score in teacher feature space; the chosen patch
is injected via a residual connection to tighten feature fit while controlling injected complexity.
Second, Persistent Topology Alignment (PTA) regularizes synthesis with persistent homology: we build
a mutual k-NN feature graph, compute persistence images of components and loops, and penalize
topology discrepancies between real and synthetic sets, mitigating pull-to-anchor effect. Across
CIFAR-100, Tiny-ImageNet, ImageNet-1K, and multiple ImageNet subsets, RETA consistently outperforms
various baselines under comparable time and memory, especially reaching 64.3% top-1 accuracy on
ImageNet-1K with ResNet-18 at 50 images per class, +3.1% over the best prior.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/3219 - Fixed Anchors Are Not Enough - Dynamic Retrieval and Persistent Homology for Dataset Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Muquan, Gou, Hang, Ma, Yingyi, Wang, Rongzheng, Qin, Ke, He, Tao

