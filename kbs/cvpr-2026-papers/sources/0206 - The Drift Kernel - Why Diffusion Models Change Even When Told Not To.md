---
doc_type: source
venue: CVPR 2026
paper_index: 206
---

# 0206. The Drift Kernel: Why Diffusion Models Change Even When Told Not To

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ram_The_Drift_Kernel_Why_Diffusion_Models_Change_Even_When_Told_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ram_The_Drift_Kernel_Why_Diffusion_Models_Change_Even_When_Told_CVPR_2026_paper.pdf
- Authors: Ram, Gokul Srinath Seetha, Elavazhagan, Rashmi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0206 - The Drift Kernel - Why Diffusion Models Change Even When Told Not To]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/visual-tracking|Visual Tracking]]

## Abstract

Even when told to "do nothing," modern diffusion models subtly alter their output relative to the
input they are supposed to preserve. We call this effect No-Op Drift. We introduce the Drift Kernel
K_M(sigma), defined as the expected perceptual deviation induced when running a diffusion model at
noise strength sigma under a null instruction. Using 120,000 baseline samples (30,000 per model
across SD15, SD21, SDXL, and InstructPix2Pix) and 9,600 ablation samples (four strengths, null
versus strict copy prompts), we show that variance-driven diffusion models follow a quadratic form
K_M(sigma) approximately equal to k_M sigma^2 plus c_M, with aggregate R^2 equal to 0.97. We derive
this scaling from first principles via a Taylor expansion of the decoder, yielding k_M equal to
Tr(J_D J_D^T), which depends only on the decoder Jacobian and not on prompts. To validate
mechanistic structure, we construct synthetic decoders that reproduce the two regimes seen in
practice: quadratic variance-driven drift and flat, high-variance edit-driven drift. We show that
prompt wording has negligible effect (less than 17 percent coefficient difference), proving that
drift is structural and not prompt-induced. We release NoOp-Bench, a benchmark with 10,000 inputs
and full code for reproducible kernel estimation. Additional proofs, ablations, LPIPS and CLIP
metrics, and extended visualizations appear in the Supplementary Material.

