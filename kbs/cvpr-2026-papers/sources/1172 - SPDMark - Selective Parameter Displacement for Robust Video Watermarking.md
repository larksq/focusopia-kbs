---
doc_type: source
venue: CVPR 2026
paper_index: 1172
---

# 1172. SPDMark: Selective Parameter Displacement for Robust Video Watermarking

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fares_SPDMark_Selective_Parameter_Displacement_for_Robust_Video_Watermarking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fares_SPDMark_Selective_Parameter_Displacement_for_Robust_Video_Watermarking_CVPR_2026_paper.pdf
- Authors: Fares, Samar, Tastan, Nurbek, Nandakumar, Karthik
- Local PDF: not downloaded

## Linked summary

- [[summaries/1172 - SPDMark - Selective Parameter Displacement for Robust Video Watermarking]]

## Concepts

- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/watermarking|Watermarking]]

## Abstract

The advent of high-quality video generation models has amplified the need for robust watermarking
schemes that can be used to reliably detect and track the provenance of generated videos. Existing
video watermarking methods based on both post-hoc and in-generation approaches fail to
simultaneously achieve imperceptibility, robustness, and computational efficiency. This work
introduces a novel framework for in-generation video watermarking called \texttt SPDMark (pronounced
`SpeedMark') based on selective parameter displacement of a video diffusion model. Watermarks are
embedded into the generated videos by modifying a subset of parameters in the generative model. To
make the problem tractable, the displacement is modeled as an additive composition of layer-wise
basis shifts, where the final composition is indexed by the watermarking key. For parameter
efficiency, this work specifically leverages low-rank adaptation (LoRA) to implement the basis
shifts. During the training phase, the basis shifts and the watermark extractor are jointly learned
by minimizing a combination of message recovery, perceptual similarity, and temporal consistency
losses. To detect and localize temporal modifications in the watermarked videos, we use a
cryptographic hashing function to derive frame-specific watermark messages from the given base
watermarking key. During watermark extraction, maximum bipartite matching is applied to recover the
correct frame order, even from temporally tampered videos. Evaluations on both text-to-video and
image-to-video generation models demonstrate the ability of \texttt SPDMark to generate
imperceptible watermarks that can be recovered with high accuracy and also establish its robustness
against a variety of common video modifications.

