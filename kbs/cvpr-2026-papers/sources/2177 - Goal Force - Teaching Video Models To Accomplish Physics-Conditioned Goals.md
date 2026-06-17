---
doc_type: source
venue: CVPR 2026
paper_index: 2177
---

# 2177. Goal Force: Teaching Video Models To Accomplish Physics-Conditioned Goals

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gillman_Goal_Force_Teaching_Video_Models_To_Accomplish_Physics-Conditioned_Goals_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gillman_Goal_Force_Teaching_Video_Models_To_Accomplish_Physics-Conditioned_Goals_CVPR_2026_paper.pdf
- Authors: Gillman, Nate, Zhou, Yinghua, Tang, Zitian, Luo, Evan, Chakravarthy, Arjan, Aggarwal, Daksh, Freeman, Michael, Sun, Chen
- Local PDF: not downloaded

## Linked summary

- [[summaries/2177 - Goal Force - Teaching Video Models To Accomplish Physics-Conditioned Goals]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Abstract

Recent advancements in video generation have enabled the development of "world models" capable of
simulating potential futures for robotics and planning. However, specifying precise goals for these
models remains a challenge; text instructions are often too abstract to capture physical nuances,
while target images are frequently infeasible to specify for dynamic tasks. To address this, we
introduce Goal Force, a novel framework that allows users to define goals via explicit force vectors
and intermediate dynamics, mirroring how humans conceptualize physical tasks. We train a video
generation model on a curated dataset of synthetic causal primitives--such as elastic collisions and
falling dominos--teaching it to propagate forces through time and space. Despite being trained on
simple physics data, our model exhibits remarkable zero-shot generalization to complex, real-world
scenarios, including tool manipulation and multi-object causal chains. Our results suggest that by
grounding video generation in fundamental physical interactions, models can emerge as implicit
neural physics simulators, enabling precise, physics-aware planning without reliance on external
engines.

