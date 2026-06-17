---
doc_type: short
full_text: sources/2130 - Learning to Reason in 4D - Dynamic Spatial Understanding for Vision Language Models.md
---

# 2130. Learning to Reason in 4D: Dynamic Spatial Understanding for Vision Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Reason in 4D: Dynamic Spatial Understanding for Vision Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Learning_to_Reason_in_4D_Dynamic_Spatial_Understanding_for_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Learning_to_Reason_in_4D_Dynamic_Spatial_Understanding_for_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLM) excel at general understanding yet remain weak at dynamic spatial
reasoning (DSR), i.e., reasoning about the evolvement of object geometry and relationship in 3D
space over time, largely due to the scarcity of scalable 4D-aware training resources. To bridge this
gap across aspects of dataset, benchmark and model, we introduce DSR Suite. First, we propose an
automated pipeline that generates multiple-choice question-answer pairs from in-the-wild videos for
DSR. By leveraging modern vision foundation models, the pipeline extracts rich geometric and motion
information, including camera poses, local point clouds, object masks, orientations, and 3D
trajectories. These geometric cues enable the construction of DSR-Train for learning and further
human-refined DSR-Bench for evaluation. Compared with previous works, our data emphasize (i)
in-the-wild video sources, (ii) object- and scene-level 3D requirements, (iii) viewpoint
transformations, (iv) multi-object interactions, and (v) fine-grained, procedural answers. Beyond
data, we propose a lightweight Geometry Selection Module (GSM) to seamlessly integrate geometric
priors into VLMs, which condenses question semantics and extracts question-relevant knowledge from
pretrained 4D reconstruction priors into a compact set of geometry tokens. This targeted extraction
avoids overwhelming the model with irrelevant knowledge. Experiments show that integrating DSR-Train
and GSM into Qwen2.5-VL-7B significantly enhances its dynamic spatial reasoning capability, while
maintaining accuracy on general video understanding benchmarks.

## Key concepts

- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2130 - Learning to Reason in 4D - Dynamic Spatial Understanding for Vision Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Shengchao, Chen, Yuxin, Ge, Yuying, Huang, Wei, Lin, Jiehong, Shan, Ying, Qi, Xiaojuan

