---
doc_type: source
venue: CVPR 2026
paper_index: 166
---

# 0166. MeanFlow Transformers with Representation Autoencoders

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_MeanFlow_Transformers_with_Representation_Autoencoders_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_MeanFlow_Transformers_with_Representation_Autoencoders_CVPR_2026_paper.pdf
- Authors: Hu, Zheyuan, Lai, Chieh-Hsin, Wu, Ge, Mitsufuji, Yuki, Ermon, Stefano
- Local PDF: not downloaded

## Linked summary

- [[summaries/0166 - MeanFlow Transformers with Representation Autoencoders]]

## Concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/flow-matching|Flow Matching]]

## Abstract

MeanFlow (MF) is a diffusion-motivated generative model that enables efficient few-step generation
by learning long jumps directly from noise to data. In practice, it is often used as a latent MF by
leveraging the pre-trained Stable Diffusion variational autoencoder (SD-VAE) for high-dimensional
data modeling. However, MF training remains computationally demanding and is often unstable. During
inference, the SD-VAE decoder dominates the generation cost, and MF depends on complex guidance
hyperparameters for class-conditional generation. In this work, we develop an efficient training and
sampling scheme for MF in the latent space of a Representation Autoencoder (RAE), where a
pre-trained vision encoder (e.g., DINO) provides semantically rich latents paired with a lightweight
decoder. We observe that naive MF training in the RAE latent space suffers from severe gradient
explosion. To stabilize and accelerate training, we adopt Consistency Mid-Training for
trajectory-aware initialization and use a two-stage scheme: distillation from a pre-trained flow
matching teacher to speed convergence and reduce variance, followed by an optional bootstrapping
stage with a one-point velocity estimator to further reduce deviation from the oracle mean flow.
This design removes the need for guidance, simplifies training configurations, and reduces
computation in both training and sampling. Empirically, our method achieves a 1-step FID of 2.03,
outperforming vanilla MF's 3.43, while reducing sampling GFLOPS by 38% and total training cost by
83% on ImageNet 256. We further scale our approach to ImageNet 512, achieving a competitive one-step
FID of 3.23 with the lowest GFLOPS among all baselines.

