---
doc_type: short
full_text: sources/2316 - One Algorithm to Align Them All.md
---

# 2316. One Algorithm to Align Them All

**Source type:** CVPR 2026 accepted paper
**Paper title:** One Algorithm to Align Them All
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pang_One_Algorithm_to_Align_Them_All_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pang_One_Algorithm_to_Align_Them_All_CVPR_2026_paper.pdf

## Abstract-backed summary

We suggest a new multi-modal algorithm for joint inference of paired structurally aligned samples
with Rectified Flow models. While some existing methods propose a codependent generation process,
they do not view the problem of joint generation from a structural alignment perspective. Recent
work uses Score Distillation Sampling to generate aligned 3D models, but SDS is known to be
time-consuming, prone to mode collapse, and often provides cartoonish results. By contrast, our
suggested approach relies on the joint transport of a segment in the sample space, yielding faster
computation at inference time. Our approach can be built on top of an arbitrary Rectified Flow model
operating on the structured latent space. We show the applicability of our method to the domains of
image, video, and 3D shape generation using state-of-the-art baselines and evaluate it against both
editing-based and joint inference-based competing approaches. We demonstrate a high degree of
structural alignment for the sample pairs obtained with our method and a high visual quality of the
samples. Our method improves the state-of-the-art for image and video generation pipelines. For 3D
generation, it is able to show comparable quality while working orders of magnitude faster.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2316 - One Algorithm to Align Them All]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pang, Boyi, Ignatyev, Savva, Ippolitov, Vladimir, Khafizov, Ramil, Melnik, Yurii, Voynov, Oleg, Nakhodnov, Maksim, Alanov, Aibek, Fan, Xiaopeng, Wonka, Peter, Burnaev, Evgeny

