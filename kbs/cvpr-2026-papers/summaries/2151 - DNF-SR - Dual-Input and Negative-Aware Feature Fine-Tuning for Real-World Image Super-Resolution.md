---
doc_type: short
full_text: sources/2151 - DNF-SR - Dual-Input and Negative-Aware Feature Fine-Tuning for Real-World Image Super-Resolution.md
---

# 2151. DNF-SR: Dual-Input and Negative-Aware Feature Fine-Tuning for Real-World Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** DNF-SR: Dual-Input and Negative-Aware Feature Fine-Tuning for Real-World Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_DNF-SR_Dual-Input_and_Negative-Aware_Feature_Fine-Tuning_for_Real-World_Image_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_DNF-SR_Dual-Input_and_Negative-Aware_Feature_Fine-Tuning_for_Real-World_Image_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Benefiting from the powerful generative priors of diffusion models, diffusion-based real-world image
super-resolution (Real-ISR) methods have demonstrated impressive performance.To achieve efficient
Real-ISR, several recent works have designed one-step diffusion-based models.Howerver, unmediatedly
feeding LR into a diffusion model creates a distributional gap with the model's original input.A
straightforward approach to reduce the distribution gap is to introduce noise to the LR latents.
However, directly adding noise inevitably corrupts the content of the LR images.In this study, we
propose DNF-SR, a Dual-input and Negative-aware Feature fine-tuning method for
Real-ISR.Specifically, we use a dual-input strategy that concatenates the original LR image with the
noisy LR input and feeds them into a diffusion-based image editing model, ensuring both
high-fidelity one-step super-resolution and improved perceptual and content
consistency.Additionally, the noise present in the noisy LR input introduces randomness and
diversity into the outputs. We exploit this property and propose a post-training optimization
method, Negative-aware Feature Fine-Tuning (NF2T), which guides the model toward producing
higher-quality results.NF^2T classifies multiple outputs into positive and negative subsets and then
defines implicit policy improvement directions in both the image and feature spaces, thereby further
enhancing the stability of the optimization.Extensive experiments show that DNF-SR outperforms other
methods.Code will be released.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/2151 - DNF-SR - Dual-Input and Negative-Aware Feature Fine-Tuning for Real-World Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Shuhao, Liao, Wenjie, Vance, Hayden, Dong, Hang, Zhang, Rui, Guo, Chun-Le, Li, Chongyi

