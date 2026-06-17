---
doc_type: short
full_text: sources/0671 - Stability-Driven Motion Generation for Object-Guided Human-Human Co-Manipulation.md
---

# 0671. Stability-Driven Motion Generation for Object-Guided Human-Human Co-Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stability-Driven Motion Generation for Object-Guided Human-Human Co-Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Stability-Driven_Motion_Generation_for_Object-Guided_Human-Human_Co-Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Stability-Driven_Motion_Generation_for_Object-Guided_Human-Human_Co-Manipulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Co-manipulation requires multiple humans to synchronize their motions with a shared object while
ensuring reasonable interactions, maintaining natural poses, and preserving stable states. However,
most existing motion generation approaches are designed for single-character scenarios or fail to
account for payload-induced dynamics. In this work, we propose a flow-matching framework that
ensures the generated co-manipulation motions align with the intended goals while maintaining
naturalness and effectiveness. Specifically, we first introduce a generative model that derives
explicit manipulation strategies from the object's affordance and spatial configuration, which guide
the motion flow toward successful manipulation. To improve motion quality, we then design an
adversarial interaction prior that promotes natural individual poses and realistic inter-person
interactions during co-manipulation. In addition, we also incorporate a stability-driven simulation
into the flow matching process, which refines unstable interaction states through sampling-based
optimization and directly adjusts the vector field regression to promote more effective
manipulation. The experimental results demonstrate that our method achieves higher contact accuracy,
lower penetration, and better distributional fidelity compared to state-of-the-art human-object
interaction baselines. The code will be made publicly available.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/0671 - Stability-Driven Motion Generation for Object-Guided Human-Human Co-Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Jiahao, Yuan, Xiaohan, Wu, Xingchen, Xu, Chongyang, Li, Kun, Huang, Buzhen

