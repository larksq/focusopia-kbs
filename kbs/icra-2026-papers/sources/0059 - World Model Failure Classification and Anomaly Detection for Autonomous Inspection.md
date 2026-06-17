---
doc_type: source
venue: ICRA 2026
paper_index: 59
---

# 0059. World Model Failure Classification and Anomaly Detection for Autonomous Inspection

## Provenance

- arXiv: http://arxiv.org/abs/2602.16182v1
- PDF: https://arxiv.org/pdf/2602.16182v1
- Authors: Michelle Ho, Muhammad Fadhil Ginting, Isaac R. Ward, Andrzej Reinke, Mykel J. Kochenderfer, Ali-akbar Agha-Mohammadi, Shayegan Omidshafiei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0059 - World Model Failure Classification and Anomaly Detection for Autonomous Inspection]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/challenging-due|Challenging Due]]
- [[concepts/that-combines|That Combines]]

## Abstract

Autonomous inspection robots for monitoring industrial sites can reduce costs and risks associated
with human-led inspection. However, accurate readings can be challenging due to occlusions, limited
viewpoints, or unexpected environmental conditions. We propose a hybrid framework that combines
supervised failure classification with anomaly detection, enabling classification of inspection
tasks as a success, known failure, or anomaly (i.e., out-of-distribution) case. Our approach uses a
world model backbone with compressed video inputs. This policy-agnostic, distribution-free framework
determines classifications based on two decision functions set by conformal prediction (CP)
thresholds before a human observer does. We evaluate the framework on gauge inspection feeds
collected from office and industrial sites and demonstrate real-time deployment on a Boston Dynamics
Spot. Experiments show over 90% accuracy in distinguishing between successes, failures, and OOD
cases, with classifications occurring earlier than a human observer. These results highlight the
potential for robust, anticipatory failure detection in autonomous inspection tasks or as a feedback
signal for model training to assess and improve the quality of training data. Project website:
https://autoinspection-classification.github.io

