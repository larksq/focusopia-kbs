---
doc_type: source
venue: CVPR 2026
paper_index: 2768
---

# 2768. Understanding, Accelerating, and Improving MeanFlow Training

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Understanding_Accelerating_and_Improving_MeanFlow_Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Understanding_Accelerating_and_Improving_MeanFlow_Training_CVPR_2026_paper.pdf
- Authors: Kim, Jin-Young, Go, Hyojun, Bogensperger, Lea, Erbach, Julius, Kalischek, Nikolai, Tombari, Federico, Schindler, Konrad, Narnhofer, Dominik
- Local PDF: not downloaded

## Linked summary

- [[summaries/2768 - Understanding, Accelerating, and Improving MeanFlow Training]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]

## Abstract

MeanFlow promises high-quality generative modeling in few steps, by jointly learning instantaneous
and average velocity fields. Yet, the underlying training dynamics remain unclear. We analyze the
interaction between the two velocities and find: (i) well-established instantaneous velocity is a
prerequisite for learning average velocity; (ii) learning of instantaneous velocity benefits from
average velocity when the temporal gap is small, but degrades as the gap increases; and (iii)
task-affinity analysis indicates that smooth learning of large-gap average velocities, essential for
one-step generation, depends on the prior formation of accurate instantaneous and small-gap average
velocities. Guided by these observations, we design an effective training scheme that accelerates
the formation of instantaneous velocity, then shifts emphasis from short- to long-interval average
velocity. Our enhanced MeanFlow training yields faster convergence and significantly better few-step
generation: With the same DiT-XL backbone, our method reaches an impressive FID of 2.87 on 1-NFE
ImageNet 256x256, compared to 3.43 for the conventional MeanFlow baseline. Alternatively, our method
matches the performance of the MeanFlow baseline with 2.5x shorter training time, or with a smaller
DiT-L backbone.

