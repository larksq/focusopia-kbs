---
doc_type: short
full_text: sources/0713 - EnergyAction - Unimanual to Bimanual Composition with Energy-Based Models.md
---

# 0713. EnergyAction: Unimanual to Bimanual Composition with Energy-Based Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** EnergyAction: Unimanual to Bimanual Composition with Energy-Based Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_EnergyAction_Unimanual_to_Bimanual_Composition_with_Energy-Based_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_EnergyAction_Unimanual_to_Bimanual_Composition_with_Energy-Based_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in unimanual manipulation policies have achieved remarkable success across diverse
robotic tasks through abundant training data and well-established model architectures. However,
extending these capabilities to bimanual manipulation remains challenging due to the lack of
bimanual demonstration data and the complexity of coordinating dual-arm actions. Existing approaches
either rely on extensive bimanual datasets or fail to effectively leverage pre-trained unimanual
policies. To address this limitation, we propose EnergyAction, a novel framework that
compositionally transfers unimanual manipulation policies to bimanual tasks through the Energy-Based
Models (EBMs). Specifically, our method incorporates three key innovations. First, we model
individual unimanual policies as EBMs and leverage their compositional properties to compose left
and right arm actions, enabling the fusion of unimanual policies into a bimanual policy. Second, we
introduce an energy-based temporal-spatial coordination mechanism through energy constraints,
ensuring the generated bimanual actions are both temporal coherence and spatial feasibility. Third,
we propose two different energy-aware denoising strategies that dynamically adapt denoising steps
based on action quality assessment. These strategies ensure the generation of high-quality actions
while maintaining superior computational efficiency compared to fixed-step denoising approaches.
Experimental results demonstrate that EnergyAction effectively transfers unimanual knowledge to
bimanual tasks, achieving superior performance on both simulated and real-world tasks with minimal
bimanual data.

## Key concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0713 - EnergyAction - Unimanual to Bimanual Composition with Energy-Based Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Mingchen, Deng, Xiang, Wei, Jie, Jiang, Dongmei, Nie, Liqiang, Guan, Weili

