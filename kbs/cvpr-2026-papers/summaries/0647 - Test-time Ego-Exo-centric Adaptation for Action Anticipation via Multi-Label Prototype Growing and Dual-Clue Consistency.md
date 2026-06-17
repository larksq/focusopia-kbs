---
doc_type: short
full_text: sources/0647 - Test-time Ego-Exo-centric Adaptation for Action Anticipation via Multi-Label Prototype Growing and Dual-Clue Consistency.md
---

# 0647. Test-time Ego-Exo-centric Adaptation for Action Anticipation via Multi-Label Prototype Growing and Dual-Clue Consistency

**Source type:** CVPR 2026 accepted paper
**Paper title:** Test-time Ego-Exo-centric Adaptation for Action Anticipation via Multi-Label Prototype Growing and Dual-Clue Consistency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Test-time_Ego-Exo-centric_Adaptation_for_Action_Anticipation_via_Multi-Label_Prototype_Growing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Test-time_Ego-Exo-centric_Adaptation_for_Action_Anticipation_via_Multi-Label_Prototype_Growing_CVPR_2026_paper.pdf

## Abstract-backed summary

Efficient adaptation between Egocentric (Ego) and Exocentric (Exo) views is crucial for applications
such as human-robot cooperation. However, the success of most existing Ego-Exo adaptation methods
relies heavily on target-view data for training, thereby increasing computational and data
collection costs. In this paper, we make the first exploration of a Test-time Ego-Exo Adaptation for
Action Anticipation (TE^ 2 A^ 3 ) task, which aims to adjust the source-view-trained model online
during test time to anticipate target-view actions. It is challenging for existing Test-Time
Adaptation (TTA) methods to address this task due to the multi-action candidates and significant
temporal-spatial inter-view gap. Hence, we propose a novel Dual-Clue enhanced Prototype Growing
Network (DCPGN), which accumulates multi-label knowledge and integrates cross-modality clues for
effective test-time Ego-Exo adaptation and action anticipation. Specifically, we propose a
Multi-Label Prototype Growing Module (ML-PGM) to balance multiple positive classes via multi-label
assignment and confidence-based reweighting for class-wise memory banks, which are updated by an
entropy priority queue strategy. Then, the Dual-Clue Consistency Module (DCCM) introduces a
lightweight narrator to generate textual clues indicating action progressions, which complement the
visual clues containing various objects. Moreover, we constrain the inferred textual and visual
logits to construct dual-clue consistency for temporally and spatially bridging Ego and Exo views.
Extensive experiments on the newly proposed EgoMe-anti and the existing EgoExoLearn benchmarks show
the effectiveness of our method, which outperforms related state-of-the-art methods by a large
margin. Code is available at \href https://github.com/ZhaofengSHI/DCPGN
https://github.com/ZhaofengSHI/DCPGN .

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0647 - Test-time Ego-Exo-centric Adaptation for Action Anticipation via Multi-Label Prototype Growing and Dual-Clue Consistency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Zhaofeng, Qiu, Heqian, Wang, Lanxiao, Wu, Qingbo, Meng, Fanman, Pan, Lili, Li, Hongliang

