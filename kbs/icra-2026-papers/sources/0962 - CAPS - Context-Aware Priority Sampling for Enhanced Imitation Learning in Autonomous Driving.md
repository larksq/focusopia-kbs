---
doc_type: source
venue: ICRA 2026
paper_index: 962
---

# 0962. CAPS: Context-Aware Priority Sampling for Enhanced Imitation Learning in Autonomous Driving

## Provenance

- arXiv: http://arxiv.org/abs/2503.01650v2
- PDF: https://arxiv.org/pdf/2503.01650v2
- Authors: Hamidreza Mirkhani, Behzad Khamidehi, Ehsan Ahmadi, Mohammed Elmahgiubi, Weize Zhang, Fazel Arasteh, Umar Rajguru, Kasra Rezaee, Dongfeng Bai
- Local PDF: not downloaded

## Linked summary

- [[summaries/0962 - CAPS - Context-Aware Priority Sampling for Enhanced Imitation Learning in Autonomous Driving]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-systems|Autonomous Systems]]
- [[concepts/closed-loop|Closed Loop]]

## Abstract

In this paper, we introduce Context-Aware Priority Sampling (CAPS), a novel method designed to
enhance data efficiency in learning-based autonomous driving systems. CAPS addresses the challenge
of imbalanced datasets in imitation learning by leveraging Vector Quantized Variational Autoencoders
(VQ-VAEs). In this way, we can get structured and interpretable data representations, which help to
reveal meaningful patterns in the data. These patterns are used to group the data into clusters,
with each sample being assigned a cluster ID. The cluster IDs are then used to re-balance the
dataset, ensuring that rare yet valuable samples receive higher priority during training. We
evaluate our method through closed-loop experiments in the CARLA simulator. The results on
Bench2Drive scenarios demonstrate the effectiveness of CAPS in enhancing model generalization, with
substantial improvements in both driving score and success rate.

