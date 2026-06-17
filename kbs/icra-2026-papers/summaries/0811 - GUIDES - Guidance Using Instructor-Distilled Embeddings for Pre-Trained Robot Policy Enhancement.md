---
doc_type: short
full_text: sources/0811 - GUIDES - Guidance Using Instructor-Distilled Embeddings for Pre-Trained Robot Policy Enhancement.md
---

# 0811. GUIDES: Guidance Using Instructor-Distilled Embeddings for Pre-Trained Robot Policy Enhancement

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GUIDES: Guidance Using Instructor-Distilled Embeddings for Pre-Trained Robot Policy Enhancement
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.03400v3
- PDF: https://arxiv.org/pdf/2511.03400v3

## Abstract-backed summary

Pre-trained robot policies serve as the foundation of many validated robotic systems, which
encapsulate extensive embodied knowledge. However, they often lack the semantic awareness
characteristic of foundation models, and replacing them entirely is impractical in many situations
due to high costs and the loss of accumulated knowledge. To address this gap, we introduce GUIDES, a
lightweight framework that augments pre-trained policies with semantic guidance from foundation
models without requiring architectural redesign. GUIDES employs a fine-tuned vision-language model
(Instructor) to generate contextual instructions, which are encoded by an auxiliary module into
guidance embeddings. These embeddings are injected into the policy's latent space, allowing the
legacy model to adapt to this new semantic input through brief, targeted fine-tuning. For
inference-time robustness, a large language model-based Reflector monitors the Instructor's
confidence and, when confidence is low, initiates a reasoning loop that analyzes execution history,
retrieves relevant examples, and augments the VLM's context to refine subsequent actions. Extensive
validation in the RoboCasa simulation environment across diverse policy architectures shows
consistent and substantial improvements in task success rates. Real-world deployment on a UR5 robot
further demonstrates that GUIDES enhances motion precision for critical sub-tasks such as grasping.
Overall, GUIDES offers a practical and resource-efficient pathway to upgrade, rather than replace,
validated robot policies.

## Key concepts

- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/policy-that|Policy That]]
- [[concepts/pre-trained|Pre Trained]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0811 - GUIDES - Guidance Using Instructor-Distilled Embeddings for Pre-Trained Robot Policy Enhancement]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Minquan Gao, Xinyi Li, Qing Yan, Xiaojian Sun, Xiaopan Zhang, Chien-Ming Huang, Jiachen Li

