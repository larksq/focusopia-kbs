---
doc_type: short
full_text: sources/3568 - Self-Consistency for LLM-Based Motion Trajectory Generation and Verification.md
---

# 3568. Self-Consistency for LLM-Based Motion Trajectory Generation and Verification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Self-Consistency for LLM-Based Motion Trajectory Generation and Verification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Self-Consistency_for_LLM-Based_Motion_Trajectory_Generation_and_Verification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Self-Consistency_for_LLM-Based_Motion_Trajectory_Generation_and_Verification_CVPR_2026_paper.pdf

## Abstract-backed summary

Self-consistency has proven to be an effective technique for improving LLM performance on natural
language reasoning tasks in a lightweight, unsupervised manner. In this work, we study how to adapt
self-consistency to visual domains. Specifically, we consider the generation and verification of
LLM-produced motion graphics trajectories. Given a prompt (e.g., "Move the circle in a spiral
path"), we first sample diverse motion trajectories from an LLM, and then identify groups of
consistent trajectories via clustering. Our key insight is to model the family of shapes associated
with a prompt as a prototype trajectory paired with a group of geometric transformations (e.g.,
rigid, similarity, and affine). Two trajectories can then be considered consistent if one can be
transformed into the other under the warps allowable by the transformation group. We propose an
algorithm that automatically recovers a shape family, using hierarchical relationships between a set
of candidate transformation groups. Our approach improves the accuracy of LLM-based trajectory
generation by 4-6%. We further extend our method to support verification, observing 11% precision
gains over VLM baselines. Our code and dataset are available at
https://majiaju.io/trajectory-self-consistency

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3568 - Self-Consistency for LLM-Based Motion Trajectory Generation and Verification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Jiaju, Jones, R. Kenny, Wu, Jiajun, Agrawala, Maneesh

