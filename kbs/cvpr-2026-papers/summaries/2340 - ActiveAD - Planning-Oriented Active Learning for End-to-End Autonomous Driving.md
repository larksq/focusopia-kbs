---
doc_type: short
full_text: sources/2340 - ActiveAD - Planning-Oriented Active Learning for End-to-End Autonomous Driving.md
---

# 2340. ActiveAD: Planning-Oriented Active Learning for End-to-End Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** ActiveAD: Planning-Oriented Active Learning for End-to-End Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_ActiveAD_Planning-Oriented_Active_Learning_for_End-to-End_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_ActiveAD_Planning-Oriented_Active_Learning_for_End-to-End_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

End-to-end differentiable learning has emerged as a prominent paradigm in autonomous driving (AD). A
significant bottleneck in this approach is its substantial demand for high-quality labeled data,
such as 3D bounding boxes and semantic segmentation, which are especially expensive to annotate
manually. This challenge is exacerbated by the long tailed distribution in AD datasets, where a
substantial portion of the collected data might be trivial (e.g. simply driving straight on a
straight road) and only a minority of instances are critical to safety. In this paper, we propose
ActiveAD, a planning-oriented active learning strategy designed to enhance sampling and labeling
efficiency in end-to-end autonomous driving. ActiveAD progressively annotates parts of collected raw
data based on our newly developed metrics. We design innovative diversity metrics to enhance initial
sample selection, addressing the cold-start problem. Furthermore, we develop uncertainty metrics to
select valuable samples for the ultimate purpose of route planning during subsequent batch
selection. Empirical results demonstrate that our approach significantly surpasses traditional
active learning methods. Remarkably, our method achieves comparable results to state-of-the-art
end-to-end AD methods - by using only 30% data in both open-loop nuScenes and closed-loop CARLA
evaluation.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2340 - ActiveAD - Planning-Oriented Active Learning for End-to-End Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Han, Jia, Xiaosong, Xie, Yichen, Sun, Siyu, Liao, Wenlong, Yang, Xiaokang, Yan, Junchi

