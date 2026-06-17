---
doc_type: short
full_text: sources/0340 - AnchorDream - Repurposing Video Diffusion for Embodiment-Aware Robot Data Synthesis.md
---

# 0340. AnchorDream: Repurposing Video Diffusion for Embodiment-Aware Robot Data Synthesis

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** AnchorDream: Repurposing Video Diffusion for Embodiment-Aware Robot Data Synthesis
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.11797v1
- PDF: https://arxiv.org/pdf/2512.11797v1

## Abstract-backed summary

The collection of large-scale and diverse robot demonstrations remains a major bottleneck for
imitation learning, as real-world data acquisition is costly and simulators offer limited diversity
and fidelity with pronounced sim-to-real gaps. While generative models present an attractive
solution, existing methods often alter only visual appearances without creating new behaviors, or
suffer from embodiment inconsistencies that yield implausible motions. To address these limitations,
we introduce AnchorDream, an embodiment-aware world model that repurposes pretrained video diffusion
models for robot data synthesis. AnchorDream conditions the diffusion process on robot motion
renderings, anchoring the embodiment to prevent hallucination while synthesizing objects and
environments consistent with the robot's kinematics. Starting from only a handful of human
teleoperation demonstrations, our method scales them into large, diverse, high-quality datasets
without requiring explicit environment modeling. Experiments show that the generated data leads to
consistent improvements in downstream policy learning, with relative gains of 36.4% in simulator
benchmarks and nearly double performance in real-world studies. These results suggest that grounding
generative world models in robot motion provides a practical path toward scaling imitation learning.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/diffusion-policy|Diffusion Policy]]

## Source note

- [[sources/0340 - AnchorDream - Repurposing Video Diffusion for Embodiment-Aware Robot Data Synthesis]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Junjie Ye, Rong Xue, Basile Van Hoorick, Pavel Tokmakov, Muhammad Zubair Irshad, Yue Wang, Vitor Guizilini

