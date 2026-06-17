---
doc_type: short
full_text: sources/0346 - Rethinking Intermediate Representation for VLM-based Robot Manipulation.md
---

# 0346. Rethinking Intermediate Representation for VLM-based Robot Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Intermediate Representation for VLM-based Robot Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Rethinking_Intermediate_Representation_for_VLM-based_Robot_Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Rethinking_Intermediate_Representation_for_VLM-based_Robot_Manipulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Model (VLM) is now an important component to enable robust robot manipulation. Yet,
using it to translate human instructions into an action-resolvable intermediate representation often
needs a tradeoff between VLM-comprehensibility and generalizability. Inspired by context-free
grammar structure, we design the Semantic Assembly representation named SEAM, by decomposing the
intermediate representation into vocabulary and grammar. Doing so leads us to a concise vocabulary
of semantically-rich operations and a VLM-friendly grammar for handling diverse unseen tasks. Also,
we design a novel open-vocabulary segmentation paradigm with an in-context learning strategy to
precisely localize fine-grained object parts for manipulation (e.g., cup handle, teapot opening)
effectively with the shortest inference time over all state-of-the-art parallel works. We then
formulate new metrics for action-generalizability and VLM-comprehensibility to evaluate mainstream
representations, demonstrating the strong performance of SEAM on both aspects. Extensive real-world
experiments further manifest the SOTA performance of SEAM under varying settings and tasks.

## Key concepts

- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0346 - Rethinking Intermediate Representation for VLM-based Robot Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Weiliang, Gao, Jialin, Pan, Jia-Hui, Wang, Gang, Li, Li Erran, Liu, Yun-Hui, Ding, Mingyu, Heng, Pheng-Ann, Fu, Chi-Wing

