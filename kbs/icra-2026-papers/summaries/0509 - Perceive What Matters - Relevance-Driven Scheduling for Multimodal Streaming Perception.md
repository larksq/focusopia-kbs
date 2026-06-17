---
doc_type: short
full_text: sources/0509 - Perceive What Matters - Relevance-Driven Scheduling for Multimodal Streaming Perception.md
---

# 0509. Perceive What Matters: Relevance-Driven Scheduling for Multimodal Streaming Perception

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Perceive What Matters: Relevance-Driven Scheduling for Multimodal Streaming Perception
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.13176v1
- PDF: https://arxiv.org/pdf/2603.13176v1

## Abstract-backed summary

In modern human-robot collaboration (HRC) applications, multiple perception modules jointly extract
visual, auditory, and contextual cues to achieve comprehensive scene understanding, enabling the
robot to provide appropriate assistance to human agents intelligently. While executing multiple
perception modules on a frame-by-frame basis enhances perception quality in offline settings, it
inevitably accumulates latency, leading to a substantial decline in system performance in streaming
perception scenarios. Recent work in scene understanding, termed Relevance, has established a solid
foundation for developing efficient methodologies in HRC. However, modern perception pipelines still
face challenges related to information redundancy and suboptimal allocation of computational
resources. Drawing inspiration from the Relevance concept and the information sparsity in HRC
events, we propose a novel lightweight perception scheduling framework that efficiently leverages
output from previous frames to estimate and schedule necessary perception modules in real-time based
on scene context. The experimental results demonstrate that the proposed perception scheduling
framework effectively reduces computational latency by up to 27.52% compared to conventional
parallel perception pipelines, while also achieving a 72.73% improvement in MMPose activation
recall. Additionally, the framework demonstrates high keyframe accuracy, achieving rates of up to
98%. The results validate the framework's capability to enhance real-time perception efficiency
without significantly compromising accuracy. The framework shows potential as a scalable and
systematic solution for multimodal streaming perception systems in HRC.

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/perception-control|Perception Control]]
- [[concepts/robot-collaboration|Robot Collaboration]]

## Source note

- [[sources/0509 - Perceive What Matters - Relevance-Driven Scheduling for Multimodal Streaming Perception]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Dingcheng Huang, Xiaotong Zhang, Kamal Youcef-Toumi

