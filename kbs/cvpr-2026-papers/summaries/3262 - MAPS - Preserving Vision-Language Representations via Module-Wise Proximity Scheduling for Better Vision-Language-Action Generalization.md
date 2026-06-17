---
doc_type: short
full_text: sources/3262 - MAPS - Preserving Vision-Language Representations via Module-Wise Proximity Scheduling for Better Vision-Language-Action Generalization.md
---

# 3262. MAPS: Preserving Vision-Language Representations via Module-Wise Proximity Scheduling for Better Vision-Language-Action Generalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** MAPS: Preserving Vision-Language Representations via Module-Wise Proximity Scheduling for Better Vision-Language-Action Generalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_MAPS_Preserving_Vision-Language_Representations_via_Module-Wise_Proximity_Scheduling_for_Better_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_MAPS_Preserving_Vision-Language_Representations_via_Module-Wise_Proximity_Scheduling_for_Better_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models inherit strong priors from pretrained Vision-Language Models
(VLMs), but naive fine-tuning often disrupts these representations and harms generalization.
Existing fixes -- freezing modules or applying uniform regularization -- either overconstrain
adaptation or ignore the differing roles of VLA components. We present MAPS (Module-Wise Proximity
Scheduling), the first robust fine-tuning framework for VLAs. Through systematic analysis, we
uncover an empirical order in which proximity constraints should be relaxed to balance stability and
flexibility. MAPS linearly schedules this relaxation, enabling visual encoders to stay close to
their pretrained priors while action-oriented language layers adapt more freely. MAPS introduces no
additional parameters or data, and can be seamlessly integrated into existing VLAs. Across
MiniVLA-VQ, MiniVLA-OFT, OpenVLA-OFT, and challenging benchmarks such as SimplerEnv, CALVIN, LIBERO,
as well as real-world evaluations on the Franka Emika Panda platform, MAPS consistently boosts both
in-distribution and out-of-distribution performance (up to +30%). Our findings highlight empirically
guided proximity to pretrained VLMs as a simple yet powerful principle for preserving generalization
in VLM-to-VLA transfer.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3262 - MAPS - Preserving Vision-Language Representations via Module-Wise Proximity Scheduling for Better Vision-Language-Action Generalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Chengyue, Zhang, Mellon M., Azarcon, Robert, Chou, Glen, Kira, Zsolt

