---
doc_type: short
full_text: sources/0312 - Synergistic Bleeding Region and Point Detection in Laparoscopic Surgical Videos.md
---

# 0312. Synergistic Bleeding Region and Point Detection in Laparoscopic Surgical Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Synergistic Bleeding Region and Point Detection in Laparoscopic Surgical Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pei_Synergistic_Bleeding_Region_and_Point_Detection_in_Laparoscopic_Surgical_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pei_Synergistic_Bleeding_Region_and_Point_Detection_in_Laparoscopic_Surgical_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Intraoperative bleeding in laparoscopic surgery causes rapid obscuration of the operative field to
hinder the surgical process and increases the risk of postoperative complications. Intelligent
detection of bleeding areas can quantify the blood loss to assist decision-making, while locating
bleeding points helps surgeons quickly identify the source of bleeding and achieve hemostasis in
time to improve surgical success rates. To fill the benchmark gap, we first construct a real-world
laparoscopic surgical bleeding detection dataset, named SurgBlood, comprising 5,330 frames from 95
surgical video clips with bleeding region and point annotations. Accordingly, we develop a dual-task
synergistic online detector called BlooDet, enabling simultaneous detection of bleeding regions and
points in laparoscopic surgery. The baseline embraces a dual-branch bidirectional guidance design
based on Segment Anything Model 2. The mask branch detects bleeding regions through adaptive edge
and point prompt embeddings, while the point branch leverages mask memory to induce bleeding point
memory modeling and captures point motion direction via inter-frame optical flow. By coupled
bidirectional guidance, our framework explores spatial-temporal correlations while exploiting memory
modeling to infer current bleeding status. Extensive experiments indicate that our method
outperforms 13 counterparts in bleeding detection. Code and data are available at
https://github.com/PJLallen/SurgBlood.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0312 - Synergistic Bleeding Region and Point Detection in Laparoscopic Surgical Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pei, Jialun, Zhou, Zhangjun, Guo, Diandian, Li, Zhixi, Qin, Jing, Du, Bo, Heng, Pheng-Ann

