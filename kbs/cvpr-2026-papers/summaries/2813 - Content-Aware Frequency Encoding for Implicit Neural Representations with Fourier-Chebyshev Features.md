---
doc_type: short
full_text: sources/2813 - Content-Aware Frequency Encoding for Implicit Neural Representations with Fourier-Chebyshev Features.md
---

# 2813. Content-Aware Frequency Encoding for Implicit Neural Representations with Fourier-Chebyshev Features

**Source type:** CVPR 2026 accepted paper
**Paper title:** Content-Aware Frequency Encoding for Implicit Neural Representations with Fourier-Chebyshev Features
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ke_Content-Aware_Frequency_Encoding_for_Implicit_Neural_Representations_with_Fourier-Chebyshev_Features_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ke_Content-Aware_Frequency_Encoding_for_Implicit_Neural_Representations_with_Fourier-Chebyshev_Features_CVPR_2026_paper.pdf

## Abstract-backed summary

Implicit Neural Representations (INRs) have emerged as a powerful paradigm for various signal
processing tasks, but their inherent spectral bias limits the ability to capture high-frequency
details. Existing methods partially mitigate this issue by using Fourier-based features, which
usually rely on fixed frequency bases. This forces multi-layer perceptrons (MLPs) to inefficiently
compose the required frequencies, thereby constraining their representational capacity. To address
this limitation, we propose Content-Aware Frequency Encoding (CAFE), which builds upon Fourier
features through multiple parallel linear layers combined via a Hadamard product. CAFE can
explicitly and efficiently synthesize a broader range of frequency bases, while the learned weights
enable the selection of task-relevant frequencies. Furthermore, we extend this framework to CAFE+,
which incorporates Chebyshev features as a complementary component to Fourier bases. This
combination provides a stronger and more stable frequency representation. Extensive experiments
across multiple benchmarks validate the effectiveness and efficiency of our approach, consistently
achieving superior performance over existing methods. Our code is available at
https://github.com/JunboKe0619/CAFE.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/neural-compression|Neural Compression]]

## Source note

- [[sources/2813 - Content-Aware Frequency Encoding for Implicit Neural Representations with Fourier-Chebyshev Features]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ke, Junbo, Xu, Yangyang, Wang, Chao, Wen, You-Wei

