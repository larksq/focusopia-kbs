---
doc_type: short
full_text: sources/3559 - 4DP-QA - Scalable QA for 4D Perception in Vision Language Models.md
---

# 3559. 4DP-QA: Scalable QA for 4D Perception in Vision Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** 4DP-QA: Scalable QA for 4D Perception in Vision Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cho_4DP-QA_Scalable_QA_for_4D_Perception_in_Vision_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cho_4DP-QA_Scalable_QA_for_4D_Perception_in_Vision_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite recent advances, Vision Language Models (VLMs) still struggle to grasp the dynamics of the
world. We note that the ability to reason about a 4D scene, challenging in itself, is further
complicated by two factors. First, VLMs observe motion indirectly via its projection onto 2D images.
Second, existing datasets fail to disentangle object and camera motion. To address these challenges,
we present a QA generation pipeline that focuses on motion-related scene understanding. We take
particular care of the entanglement of camera and object motion by casting tracking in both the
traditional way and in a novel, fixed reference system, dubbed True-Motion Tracking, which provides
an intuitive description of motion. From this pipeline, we generate a large-scale training dataset
of 400K samples, 4DP-QA (4D Perception QA), and a 2.2K-sample benchmark, 4DP-QA-Bench. Training
existing models on our dataset yields performance improvements on an external benchmark, validating
the effectiveness of our method.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3559 - 4DP-QA - Scalable QA for 4D Perception in Vision Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cho, Seokju, Badki, Abhishek, Su, Hang, Jiang, Jindong, Zeng, Ziyao, Kim, Seungryong, Liu, Sifei, Gallo, Orazio

