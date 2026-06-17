---
doc_type: source
venue: CVPR 2026
paper_index: 2546
---

# 2546. Improving Diffusion Generalization with Weak-to-Strong Segmented Guidance

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_Improving_Diffusion_Generalization_with_Weak-to-Strong_Segmented_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_Improving_Diffusion_Generalization_with_Weak-to-Strong_Segmented_Guidance_CVPR_2026_paper.pdf
- Authors: Yuan, Liangyu, Huang, Yufei, Lei, Mingkun, Zhao, Tong, Wang, Ruoyu, Chi, Changxi, Wang, Yiwei, Zhang, Chi
- Local PDF: not downloaded

## Linked summary

- [[summaries/2546 - Improving Diffusion Generalization with Weak-to-Strong Segmented Guidance]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Diffusion models generate synthetic images through an iterative refinement process. However, the
misalignment between the simulation-free objective and the iterative process often causes
accumulated gradient error along the sampling trajectory, which leads to unsatisfactory results and
a failure to generalize. Guidance techniques like Classifier Free Guidance (CFG) and AutoGuidance
(AG) alleviate this by extrapolating between the main and inferior signal for stronger
generalization. Despite empirical success, the effective operational regimes of prevalent guidance
methods are still under-explored, leading to ambiguity when selecting the appropriate guidance
method given a precondition. In this work, we first conduct synthetic comparisons to isolate and
demonstrate the effective regime of guidance methods represented by CFG and AG from the perspective
of weak-to-strong principle. Based on this, we propose a hybrid instantiation called SEG under the
principle, taking the benefits of both. Furthermore, we demonstrate that the W2S principle along
with SEG can be migrated into the training objective, improving the generalization ability of
unguided diffusion models. We validate our approach with comprehensive experiments. At inference
time, evaluations on SD3 and SD3.5 confirm that SEG outperforms existing training-free guidance
variants. Training-time experiments on transformer architectures demonstrate the effective migration
and performance gains in both conditional and unconditional settings. Code is available at
https://github.com/Westlake-AGI-Lab/SGG

