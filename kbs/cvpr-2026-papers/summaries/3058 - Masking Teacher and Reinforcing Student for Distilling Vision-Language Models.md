---
doc_type: short
full_text: sources/3058 - Masking Teacher and Reinforcing Student for Distilling Vision-Language Models.md
---

# 3058. Masking Teacher and Reinforcing Student for Distilling Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Masking Teacher and Reinforcing Student for Distilling Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Masking_Teacher_and_Reinforcing_Student_for_Distilling_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Masking_Teacher_and_Reinforcing_Student_for_Distilling_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Large-scale vision-language models (VLMs) have recently achieved remarkable multimodal
understanding, but their massive size makes them impractical for deployment on mobile or edge
devices. This raises the need for compact yet capable VLMs that can efficiently learn from powerful
large teacher. However, distilling knowledge from large teacher to small student remains challenging
due to their large size gap: the student often fails to reproduce the teacher's complex,
high-dimensional representations, leading to unstable learning and degraded performance. To address
this, we propose Masters (Masking teacher and reinforcing student), a mask-progressive reinforcement
learning (RL) distillation framework. Masters first masks and non-dominant weights of the teacher to
reduce unnecessary complexity, then progressively restores the teacher from mask to gradually
increase the teacher capacity during training. This strategy allows the student to learn richer
representations of teacher in a smooth and stable manner. To further refine knowledge transfer,
Masters integrates an offline RL stage with two complementary rewards: an accuracy reward that
measures the correctness of the generated responses, and a distillation reward that quantifies the
ease of their responses' transferability from teacher to student. Unlike online think-answer RL
paradigms that are computationally expensive and generate lengthy responses, our offline RL
leverages pre-generated responses from masked teachers. These provide rich yet efficient guidance,
enabling the students to achieve strong performance without requiring the think-answer process.
Extensive experiments across diverse VLM benchmarks demonstrate that Masters outperforms existing
compact VLMs and partially surpasses large ones, while being far more efficient. Moreover, gradually
increasing the teacher sizes during distillation (e.g., from 14B to 38B) yields smoother convergence
and stronger generalization than one-shot distillation (e.g., 38B), revealing a scalable path toward
efficient and deployable VLMs.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3058 - Masking Teacher and Reinforcing Student for Distilling Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Byung-Kwan, Wang, Yu-Chiang Frank, Hachiuma, Ryo

