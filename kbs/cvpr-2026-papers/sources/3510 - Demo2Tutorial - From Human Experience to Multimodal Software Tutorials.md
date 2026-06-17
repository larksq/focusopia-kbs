---
doc_type: source
venue: CVPR 2026
paper_index: 3510
---

# 3510. Demo2Tutorial: From Human Experience to Multimodal Software Tutorials

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_Demo2Tutorial_From_Human_Experience_to_Multimodal_Software_Tutorials_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_Demo2Tutorial_From_Human_Experience_to_Multimodal_Software_Tutorials_CVPR_2026_paper.pdf
- Authors: Bai, Zechen, Chen, Zhiheng, Lin, Yiqi, Lin, Kevin Qinghong, Gao, Difei, Guo, Xiangwu, Wang, Xin, Shou, Mike Zheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3510 - Demo2Tutorial - From Human Experience to Multimodal Software Tutorials]]

## Concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Human experience in digital environments offers a vast, underexplored resource of authentic,
untrimmed interactions that contain rich procedural knowledge. We introduce Demo2Tutorial, a
framework that transforms this experience captured via screen recordings and interaction logs into
structured, multimodal software tutorials for teaching both humans and agents. Demo2Tutorial first
collects human experience via a dedicated recorder, then parses raw experience using a multimodal
Action Parser to reconstruct perception, action, and intent. A Step Planner then abstracts these
steps into hierarchical task graphs representing goals and steps. Finally, a Tutorial Composer
transforms the parsed experience into structured, reusable image-text instructions. We evaluate the
tutorial generation quality on a new benchmark derived from official software documentation. We
further demonstrate that this distilled representation benefits (i) human learning, by automatically
generating multimodal tutorials, and (ii) agent learning, by improving downstream GUI-agent planning
and generalization. Experiments show Demo2Tutorial produces high-quality tutorials that surpass
human-authored ones and significantly outperform baseline methods, while enabling both faster human
task completion and improved GUI agent planning, demonstrating that structured tutorials distilled
from human experience can serve as effective knowledge representations for advancing both human
learning and agent capabilities. Code and data will be available at:
https://github.com/showlab/Demo2Tutorial

