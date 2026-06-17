---
doc_type: short
full_text: sources/2008 - RevINN - An End-to-End Invertible Neural Network for Reversible Adversarial Examples Generation.md
---

# 2008. RevINN: An End-to-End Invertible Neural Network for Reversible Adversarial Examples Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RevINN: An End-to-End Invertible Neural Network for Reversible Adversarial Examples Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_RevINN_An_End-to-End_Invertible_Neural_Network_for_Reversible_Adversarial_Examples_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_RevINN_An_End-to-End_Invertible_Neural_Network_for_Reversible_Adversarial_Examples_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent studies have shown that Reversible Adversarial Examples (RAE) can mislead unauthorized deep
neural networks while remaining usable for authorized users, effectively preventing image data
leakage. Existing RAE methods rely on reversibly embedding perturbation information into the
original adversarial examples to enable restoration. However, this two-stage process often results
in RAEs with inferior attack effectiveness and visual quality compared to the original versions. To
solve these challenges, we propose a novel end-to-end Invertible Neural Network for Reversible
Adversarial Examples Generation (RevINN), which directly generates RAEs in one stage by scrambling
the intrinsic frequency information of images. Specifically, our RevINN consists of the
Cross-Frequency Modulation Attack (CFMA) module and the High-Frequency Perturbation Enhancement
(HFPE) module. CFMA selectively exchanges discriminative information between low- and high-frequency
wavelet components to achieve adversariality. To fully alter high-frequency semantics, HFPE
innovatively employs a tri-branch structure for fine-grained modulation among high-frequency
subbands, enhancing perturbation strength. Finally, the modified components are recomposed into RAEs
via the inverse wavelet transform. Our RevINN is optimized with adversarial, perceptual, and
invertible losses, and can restore images based on the reversibility of the wavelet operations and
network modules. Extensive experiments demonstrate that our RevINN achieves state-of-the-art RAE
generation quality. The code is available at: https://github.com/WongJaylen/RevINN.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2008 - RevINN - An End-to-End Invertible Neural Network for Reversible Adversarial Examples Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Jielun, Pun, Chi-Man, Huang, Guoheng

