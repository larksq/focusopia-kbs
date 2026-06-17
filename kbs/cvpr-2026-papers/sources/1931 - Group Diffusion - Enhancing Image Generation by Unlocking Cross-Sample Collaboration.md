---
doc_type: source
venue: CVPR 2026
paper_index: 1931
---

# 1931. Group Diffusion: Enhancing Image Generation by Unlocking Cross-Sample Collaboration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mo_Group_Diffusion_Enhancing_Image_Generation_by_Unlocking_Cross-Sample_Collaboration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mo_Group_Diffusion_Enhancing_Image_Generation_by_Unlocking_Cross-Sample_Collaboration_CVPR_2026_paper.pdf
- Authors: Mo, Sicheng, Nguyen, Thao, Zhang, Richard, Kolkin, Nick, Iyer, Siddharth Srinivasan, Shechtman, Eli, Singh, Krishna Kumar, Lee, Yong Jae, Zhou, Bolei, Li, Yuheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/1931 - Group Diffusion - Enhancing Image Generation by Unlocking Cross-Sample Collaboration]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

In this work, we explore an untapped signal in diffusion model inference. While all previous methods
generate images independently at inference, we instead ask if samples can be generated
collaboratively. We propose Group Diffusion, unlocking the attention mechanism to be shared across
images, rather than limited to just the patches within an image. This enables images to be jointly
denoised at inference time, learning both intra and inter-image correspondence. We observe a clear
scaling effect -- larger group sizes yield stronger cross-sample attention and better generation
quality. Furthermore, we introduce a qualitative measure to capture this behavior and show that its
strength closely correlates with FID. Built on standard diffusion transformers, our GroupDiff
achieves up to 32.2% FID improvement on ImageNet-256x256. Our work reveals cross-sample inference as
an effective, previously unexplored mechanism for generative modeling.

