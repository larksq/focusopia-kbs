---
doc_type: short
full_text: sources/1985 - Learned Image Compression via Sparse Attention and Adaptive Frequency.md
---

# 1985. Learned Image Compression via Sparse Attention and Adaptive Frequency

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learned Image Compression via Sparse Attention and Adaptive Frequency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Learned_Image_Compression_via_Sparse_Attention_and_Adaptive_Frequency_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Learned_Image_Compression_via_Sparse_Attention_and_Adaptive_Frequency_CVPR_2026_paper.pdf

## Abstract-backed summary

Learned image compression (LIC) methods surpass traditional algorithms in rate-distortion (RD)
performance, but still struggle to optimally balance effectiveness and efficiency. Moreover,
although recent studies have demonstrated the effectiveness of utilizing frequency-domain
information, they typically rely on fixed frequency transforms and still lack content-adaptive
capabilities. Therefore, we propose an advanced spatial-frequency dual-path LIC method with enhanced
adaptivity and efficiency. Specifically, for the spatial path, we introduce Cross-Sparse Window
Attention, leveraging sparse, window-conditioned global tokens to efficiently model long-range
dependencies. It achieves lower computational cost and superior effectiveness than standard
Window-based Multi-head Self-attention. For the frequency path, we design a content-adaptive
frequency transform, employing a decomposition weight generator and learnable global weights to
adaptively process multi-scale frequency components. Furthermore, we propose
Denoising-as-Regularizer, a training-only module that structures and smooths the latent
representation via a denoising task, enhancing reconstruction quality at zero inference cost.
Experiments on the Kodak, CLIC, and Tecnick datasets demonstrate that the proposed method
significantly outperforms existing state-of-the-art methods in both RD performance and latency.

## Key concepts

- [[concepts/image-compression|Image Compression]]
- [[concepts/learned-image-compression|Learned Image Compression]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/1985 - Learned Image Compression via Sparse Attention and Adaptive Frequency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Huidong, Shi, Xinyan, Sun, Hui, Yue, Xiaofei, Liu, Xiaoguang, Wang, Gang, Cai, Wentong

