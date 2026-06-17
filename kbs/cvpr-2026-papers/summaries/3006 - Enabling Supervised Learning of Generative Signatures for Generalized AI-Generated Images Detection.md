---
doc_type: short
full_text: sources/3006 - Enabling Supervised Learning of Generative Signatures for Generalized AI-Generated Images Detection.md
---

# 3006. Enabling Supervised Learning of Generative Signatures for Generalized AI-Generated Images Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Enabling Supervised Learning of Generative Signatures for Generalized AI-Generated Images Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fei_Enabling_Supervised_Learning_of_Generative_Signatures_for_Generalized_AI-Generated_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fei_Enabling_Supervised_Learning_of_Generative_Signatures_for_Generalized_AI-Generated_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Extracting reliable generative traces in generated images is critical for AI-generated images
(AIGIs) detection. However, a fundamental challenge exists: AIGIs inherently contain generative
traces with no trace-free counterpart available, making supervised extraction of these artifacts
infeasible. In this work, we overcome this through a surrogate supervision framework. We design a
dynamic reconstructor that simulates diverse generative traces on real images through stochastically
varied architectures and parameters. The reconstruction residuals serve as supervision to train an
extractor that learns to isolate traces, i.e., generative signatures (GenSign). A detector then
fuses extracted GenSign with RGB features to distinguish real images from AIGIs. Our key insight is
that sufficient architectural diversity in simulation enables effective transfer to real-world
generators, resolving the absence of ground truth GenSign. Extensive experiments across four
benchmarks demonstrate state-of-the-art generalization, confirming that our simulation-based
learning paradigm is capable of extracting general and transferable forensic features.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]

## Source note

- [[sources/3006 - Enabling Supervised Learning of Generative Signatures for Generalized AI-Generated Images Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fei, Jianwei, Dai, Yunshu, Zhou, Xiaoyu, Xia, Zhihua, Piva, Alessandro

