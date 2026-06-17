---
doc_type: short
full_text: sources/2761 - Coupled Diffusion Sampling for Training-Free Multi-View Image Editing.md
---

# 2761. Coupled Diffusion Sampling for Training-Free Multi-View Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Coupled Diffusion Sampling for Training-Free Multi-View Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Alzayer_Coupled_Diffusion_Sampling_for_Training-Free_Multi-View_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Alzayer_Coupled_Diffusion_Sampling_for_Training-Free_Multi-View_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Given a collection of multi-view images, we perform consistent multi-view editing with a
training-free framework using pre-trained 2D editing models and a generative multi-view model. While
2D editing models can independently edit each image in a set of multi-view images of a 3D scene,
they do not maintain consistency across views. Existing approaches typically rely on explicit 3D
representations to average out inconsistencies, but they suffer from lengthy optimization,
instability under sparse-view settings, and blurry results. We address the problem from a different
lens, using the 2D editing model to guide a multi-view generative model during diffusion sampling.
This is achieved through our novel coupled diffusion sampling process. We concurrently sample two
trajectories from both a multi-view image distribution and a 2D edited image distribution, and
connect the samples with a coupling term. Effectively, the two models guide each other during
sampling, and the resulting sample from the multi-view model remains consistent while satisfying the
desired edit. We validate the effectiveness and generality of this framework on three distinct
multi-view image editing tasks, and demonstrate its applicability across various model
architectures. We further illustrate the effects of coupling on SoTA image and video generation
models, highlighting the potential of our method beyond multi-view editing.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/2761 - Coupled Diffusion Sampling for Training-Free Multi-View Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Alzayer, Hadi, Zhang, Yunzhi, Geng, Chen, Huang, Jia-Bin, Wu, Jiajun

