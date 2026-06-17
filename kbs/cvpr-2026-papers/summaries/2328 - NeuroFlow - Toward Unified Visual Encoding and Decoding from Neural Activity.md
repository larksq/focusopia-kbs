---
doc_type: short
full_text: sources/2328 - NeuroFlow - Toward Unified Visual Encoding and Decoding from Neural Activity.md
---

# 2328. NeuroFlow: Toward Unified Visual Encoding and Decoding from Neural Activity

**Source type:** CVPR 2026 accepted paper
**Paper title:** NeuroFlow: Toward Unified Visual Encoding and Decoding from Neural Activity
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mai_NeuroFlow_Toward_Unified_Visual_Encoding_and_Decoding_from_Neural_Activity_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mai_NeuroFlow_Toward_Unified_Visual_Encoding_and_Decoding_from_Neural_Activity_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual encoding and decoding models act as gateways to understanding the neural mechanisms
underlying human visual perception. Typically, visual encoding models that predict brain activity
from stimuli and decoding models that reproduce stimuli from brain activity are treated as distinct
tasks, requiring separate models and training procedures. This separation is inefficient and fails
to model the consistency between encoding and decoding processes. To address this limitation, we
propose NeuroFlow, the first unified framework that jointly models visual encoding and decoding from
neural activity within a single flow model. NeuroFlow introduces two key components: (i) NeuroVAE is
designed as a variational backbone to model neural variability and establish a compact, semantically
structured latent space for bidirectional modeling across visual and neural modalities. (ii)
Cross-modal Flow Matching (XFM) bypasses the typical paradigm of noise-to-data diffusion guided by a
specific modality condition, instead learning a reversibly consistent flow model between visual and
neural latent distributions. For the first time, visual encoding and decoding are reformulated as a
time-dependent, reversible process within a shared latent space for unified modeling. Empirical
results demonstrate that NeuroFlow achieves superior overall performance in visual encoding and
decoding tasks with higher computational efficiency compared to any isolated methods. We further
analyze principal factors that steer the model toward encoding-decoding consistency and, through
brain functional analyses, demonstrate that NeuroFlow captures consistent activation patterns
underlying neural variability. NeuroFlow marks a major step toward unified visual encoding and
decoding from neural activity, providing mechanistic insights that inform future bidirectional
visual brain-computer interfaces. Code and project page are publicly available at
https://michaelmaiii.github.io/NeuroFlow-S.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/2328 - NeuroFlow - Toward Unified Visual Encoding and Decoding from Neural Activity]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mai, Weijian, Nan, Mu, Zhu, Yu, Cao, Jiahang, Zhang, Rui, Dai, Yuqin, Song, Chunfeng, Luo, Andrew, Wu, Jiamin

