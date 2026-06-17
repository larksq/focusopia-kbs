---
doc_type: source
venue: CVPR 2026
paper_index: 1417
---

# 1417. Identity-Preserving Image-to-Video Generation via Reward-Guided Optimization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_Identity-Preserving_Image-to-Video_Generation_via_Reward-Guided_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_Identity-Preserving_Image-to-Video_Generation_via_Reward-Guided_Optimization_CVPR_2026_paper.pdf
- Authors: Shen, Liao, Jiang, Wentao, Zhu, Yiran, Li, Jiahe, Ge, Tiezheng, Cao, Zhiguo, Zheng, Bo
- Local PDF: not downloaded

## Linked summary

- [[summaries/1417 - Identity-Preserving Image-to-Video Generation via Reward-Guided Optimization]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Recent advances in image-to-video (I2V) generation have achieved remarkable progress in synthesizing
high-quality, temporally coherent videos from static images. Among all the applications of I2V,
human-centric video generation includes a large portion. However, existing I2V models encounter
difficulties in maintaining identity consistency between the input human image and the generated
video, especially when the person in the video exhibits significant expression changes and
movements. This issue becomes critical when the human face occupies merely a small fraction of the
image. Since humans are highly sensitive to identity variations, this poses a critical yet
under-explored challenge in I2V generation. In this paper, we propose Identity-Preserving
Reward-guided Optimization (IPRO), a novel video diffusion framework based on reinforcement learning
to enhance identity preservation. Instead of introducing auxiliary modules or altering model
architectures, our approach introduces a direct and effective tuning algorithm that optimizes
diffusion models using a face identity scorer. To improve performance and accelerate convergence,
our method backpropagates the reward signal through the last steps of the sampling chain, enabling
richer gradient feedback. We also propose a novel facial scoring mechanism that treats faces in
ground-truth videos as facial feature pools, providing multi-angle facial information to enhance
generalization. A KL-divergence regularization is further incorporated to stabilize training and
prevent overfitting to the reward signal. Extensive experiments on Wan 2.2 I2V model and our
in-house I2V model demonstrate the effectiveness of our method. Our project is available at
https://dof-gaussian.github.io/.

