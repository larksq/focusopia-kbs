---
doc_type: short
full_text: sources/1082 - Efficient Multi-Camera Tokenization with Triplanes for End-To-End Driving.md
---

# 1082. Efficient Multi-Camera Tokenization with Triplanes for End-To-End Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Efficient Multi-Camera Tokenization with Triplanes for End-To-End Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.12251v2
- PDF: https://arxiv.org/pdf/2506.12251v2

## Abstract-backed summary

Autoregressive Transformers are increasingly being deployed as end-to-end robot and autonomous
vehicle (AV) policy architectures, owing to their scalability and potential to leverage
internet-scale pretraining for generalization. Accordingly, tokenizing sensor data efficiently is
paramount to ensuring the real-time feasibility of such architectures on embedded hardware. To this
end, we present an efficient triplane-based multi-camera tokenization strategy that leverages recent
advances in 3D neural reconstruction and rendering to produce sensor tokens that are agnostic to the
number of input cameras and their resolution, while explicitly accounting for their geometry around
an AV. Experiments on a large-scale AV dataset and state-of-the-art neural simulator demonstrate
that our approach yields significant savings over current image patch-based tokenization strategies,
producing up to 72% fewer tokens, resulting in up to 50% faster policy inference while achieving the
same open-loop motion planning accuracy and improved offroad rates in closed-loop driving
simulations.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/end-end|End End]]

## Source note

- [[sources/1082 - Efficient Multi-Camera Tokenization with Triplanes for End-To-End Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Boris Ivanovic, Cristiano Saltori, Yurong You, Yan Wang, Wenjie Luo, Marco Pavone

