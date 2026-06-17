---
doc_type: short
full_text: sources/4016 - RFDM - Residual Flow Diffusion Models for Video Editing.md
---

# 4016. RFDM: Residual Flow Diffusion Models for Video Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** RFDM: Residual Flow Diffusion Models for Video Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Salehi_RFDM_Residual_Flow_Diffusion_Models_for_Video_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Salehi_RFDM_Residual_Flow_Diffusion_Models_for_Video_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Instructional video editing applies edits to an input video using only text prompts, enabling
intuitive natural-language control. Despite the rapid progress, most methods still require
fixed-length inputs and substantial compute. Meanwhile, autoregressive video generation enables
efficient variable-length synthesis, yet remains under-explored for video editing. We introduce a
causal, efficient video editing model that edits variable-length videos frame by frame. For
efficiency, we start from a 2D image-to-image (I2I) diffusion model and adapt it to video-to-video
(V2V) editing by conditioning the edit at time step t on the model's prediction at t-1. To leverage
videos' temporal redundancy, we propose a new I2I diffusion forward process formulation that
encourages the model to predict the residual between the target output and the previous prediction.
We call this \underline R esidual \underline F low \underline D iffusion \underline M odel
(\methodname), which focuses the denoising process on changes between consecutive frames. Moreover,
we propose a new benchmark that better ranks state-of-the-art methods by faithfulness for video
editing tasks. Trained on paired video data for global/local style transfer and object removal,
\methodname surpasses I2I-based methods and competes with fully spatiotemporal (3D) V2V models,
while matching the compute of image models and scaling independently of input video length. More
content can be found in \href https://smsd75.github.io/RFDM_page/ RFDM page .

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/4016 - RFDM - Residual Flow Diffusion Models for Video Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Salehi, Mohammadreza, Noroozi, Mehdi, Morreale, Luca, Chavhan, Ruchika, Chadwick, Malcolm, Gil Couto Pimentel Ramos, Alberto, Mehrotra, Abhinav

