---
doc_type: short
full_text: sources/0017 - Multi-Modal Manipulation Via Multi-Modal Policy Consensus.md
---

# 0017. Multi-Modal Manipulation Via Multi-Modal Policy Consensus

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Multi-Modal Manipulation Via Multi-Modal Policy Consensus
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.23468v3
- PDF: https://arxiv.org/pdf/2509.23468v3

## Abstract-backed summary

Effectively integrating diverse sensory modalities is crucial for robotic manipulation. However, the
typical approach of feature concatenation is often suboptimal: dominant modalities such as vision
can overwhelm sparse but critical signals like touch in contact-rich tasks, and monolithic
architectures cannot flexibly incorporate new or missing modalities without retraining. Our method
factorizes the policy into a set of diffusion models, each specialized for a single representation
(e.g., vision or touch), and employs a router network that learns consensus weights to adaptively
combine their contributions, enabling incremental of new representations. We evaluate our approach
on simulated manipulation tasks in {RLBench}, as well as real-world tasks such as occluded object
picking, in-hand spoon reorientation, and puzzle insertion, where it significantly outperforms
feature-concatenation baselines on scenarios requiring multimodal reasoning. Our policy further
demonstrates robustness to physical perturbations and sensor corruption. We further conduct
perturbation-based importance analysis, which reveals adaptive shifts between modalities.

## Key concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/multi-modal|Multi Modal]]

## Source note

- [[sources/0017 - Multi-Modal Manipulation Via Multi-Modal Policy Consensus]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haonan Chen, Jiaming Xu, Hongyu Chen, Kaiwen Hong, Binghao Huang, Chaoqi Liu, Jiayuan Mao, Yunzhu Li, Yilun Du, Katherine Driggs-Campbell

