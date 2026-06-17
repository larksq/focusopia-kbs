---
doc_type: short
full_text: sources/2822 - EmbodMocap - In-the-Wild 4D Human-Scene Reconstruction for Embodied Agents.md
---

# 2822. EmbodMocap: In-the-Wild 4D Human-Scene Reconstruction for Embodied Agents

**Source type:** CVPR 2026 accepted paper
**Paper title:** EmbodMocap: In-the-Wild 4D Human-Scene Reconstruction for Embodied Agents
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_EmbodMocap_In-the-Wild_4D_Human-Scene_Reconstruction_for_Embodied_Agents_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_EmbodMocap_In-the-Wild_4D_Human-Scene_Reconstruction_for_Embodied_Agents_CVPR_2026_paper.pdf

## Abstract-backed summary

Human behaviors in the real world naturally encode rich, long-term contextual information that can
be leveraged to train embodied agents for perception, understanding, and acting.However, existing
capture systems typically rely on costly studio setups and wearable devices, limiting the
large-scale collection of scene-conditioned human motion data in the wild.To address this, we
propose EmbodMocap, a portable and affordable data collection pipeline using two moving iPhones. Our
key idea is to jointly calibrate dual RGB-D sequences to reconstruct both humans and scenes within a
unified metric world coordinate frame.The proposed method allows metric-scale and scene-consistent
capture in everyday environments without static cameras or markers, bridging human motion and scene
geometry seamlessly.Based on the collected data, we empower three embodied AI tasks: monocular
human-scene-reconstruction, where we fine-tune on feedforward models that output metric-scale,
world-space aligned humans and scenes; physics-based character animation, where we prove our data
could be used to scale human-object interaction skills and scene-aware motion tracking; and robot
motion control, where we train a humanoid robot via sim-to-real RL to replicate human motions
depicted in videos. Experimental results validate the effectiveness of our pipeline and its
contributions towards advancing embodied AI research.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/2822 - EmbodMocap - In-the-Wild 4D Human-Scene Reconstruction for Embodied Agents]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Wenjia, Pan, Liang, Pi, Huaijin, Lou, Yuke, Ren, Xuqian, Wu, Yifan, Liao, Zhouyingcheng, Yang, Lei, Dabral, Rishabh, Theobalt, Christian, Komura, Taku

