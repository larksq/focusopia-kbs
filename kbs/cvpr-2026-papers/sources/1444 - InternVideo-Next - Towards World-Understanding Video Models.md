---
doc_type: source
venue: CVPR 2026
paper_index: 1444
---

# 1444. InternVideo-Next: Towards World-Understanding Video Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_InternVideo-Next_Towards_World-Understanding_Video_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_InternVideo-Next_Towards_World-Understanding_Video_Models_CVPR_2026_paper.pdf
- Authors: Wang, Chenting, Zhu, Yuhan, Xu, Yicheng, Yang, Jiange, Yan, Ziang, Wang, Yali, Wang, Yi, Wang, Limin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1444 - InternVideo-Next - Towards World-Understanding Video Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-representation-learning|Video Representation Learning]]
- [[concepts/world-models|World Models]]

## Abstract

Large-scale video-text pretraining achieves strong performance but depends on noisy, synthetic
captions with limited semantic coverage, often overlooking implicit world knowledge such as object
motion, 3D geometry, and physical cues. In contrast, masked video modeling (MVM) directly exploits
spatiotemporal structures but trails text-supervised methods on general tasks.We find this gap
arises from overlooked architectural issues: pixel-level reconstruction struggles with convergence
and its low-level requirement often conflicts with semantics, while latent prediction often
encourages shortcut learning.To address these, we disentangle the traditional encoder-decoder design
into an Encoder-Predictor-Decoder (EPD) framework, where the predictor acts as a latent world model,
and propose InternVideo-Next, a two-stage pretraining scheme that builds a semantically consistent
yet detail-preserving latent space for this world model.First, conventional linear decoder in pixel
MVM enforces the predictor's output latent to be linearly projected to, thus separable in pixel
space, causing the conflict with semantic abstraction.Our Stage 1 proposes a conditional diffusion
decoder and injects clean image-level semantic priors to enhance semantics and convergence, thus
bridging pixel-level fidelity with high-level semantic abstraction.Stage 2 further learns world
knowledge by predicting frozen Stage 1 targets within this space, mitigating shortcut
learning.Trained on public, unlabeled videos, InternVideo-Next achieves state-of-the-art results
across benchmarks and provides a scalable path toward general video representation learning.

