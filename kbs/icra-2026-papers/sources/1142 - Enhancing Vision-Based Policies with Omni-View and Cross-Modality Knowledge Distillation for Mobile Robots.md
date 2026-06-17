---
doc_type: source
venue: ICRA 2026
paper_index: 1142
---

# 1142. Enhancing Vision-Based Policies with Omni-View and Cross-Modality Knowledge Distillation for Mobile Robots

## Provenance

- arXiv: http://arxiv.org/abs/2603.20679v1
- PDF: https://arxiv.org/pdf/2603.20679v1
- Authors: Kai Li, Shiyu Zhao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1142 - Enhancing Vision-Based Policies with Omni-View and Cross-Modality Knowledge Distillation for Mobile Robots]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/mobile-robots|Mobile Robots]]

## Abstract

Vision-based policies are widely applied in robotics for tasks such as manipulation and locomotion.
On lightweight mobile robots, however, they face a trilemma of limited scene transferability,
restricted onboard computation resources, and sensor hardware cost. To address these issues, we
propose a knowledge distillation approach that transfers knowledge from an information-rich,
appearance invariant omniview depth policy to a lightweight monocular policy. The key idea is to
train the student not only to mimic the expert actions but also to align with the latent embeddings
of the omni view depth teacher. Experiments demonstrate that omni-view and depth inputs improve the
scene transfer and navigation performance, and that the proposed distillation method enhances the
performance of a singleview monocular policy, compared with policies solely imitating actions. Real
world experiments further validate the effectiveness and practicality of our approach. Code will be
released publicly.

