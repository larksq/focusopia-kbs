---
doc_type: short
full_text: sources/3925 - Gamba - Mamba-based graph convolutional network with dynamic graph topology learning for action recognition.md
---

# 3925. Gamba: Mamba-based graph convolutional network with dynamic graph topology learning for action recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gamba: Mamba-based graph convolutional network with dynamic graph topology learning for action recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Gamba_Mamba-based_graph_convolutional_network_with_dynamic_graph_topology_learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Gamba_Mamba-based_graph_convolutional_network_with_dynamic_graph_topology_learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing graph models predominantly utilize self-attention mechanisms to model feature correlations
between the joints of each sample, which not only neglects dynamic relation dependencies in temporal
dimension but also leads to redundant computation and difficulty in establishing a unified framework
for joint relation representation. To address these problems, this paper develops a Mamba-based
graph convolution network (Gamba) with dynamic graph topology learning. In order to capture local
motion patterns, a node classification module has been developed to categorize motion joints into
distinct types. To the best of our knowledge, this is the first work to assign motion joints with
label information to facilitate correlation learning. To capture the underlying relation of the
joints of different categories, the state space model is introduced to process enhanced temporal
features, aiming to learn dynamic adjacency matrices for long-range dependencies of the joints
across different categories. The proposed framework not only facilitates an adaptive focus on
spatio-temporal feature modeling but also has less computational complexity than traditional
self-attention-based approaches. Extensive experiments on the public NTU RGB+D 60/120 and NW-UCLA
benchmark datasets demonstrate the superiority of Gamba over state-of-the-art methods in recognition
accuracy. The source code of Gamba is available at https://github.com/RCEricZhou/Gamba.

## Key concepts

- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3925 - Gamba - Mamba-based graph convolutional network with dynamic graph topology learning for action recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Rouyi, Wu, Yangzhi, Wen, Jiajun, Gao, Can, Liu, Feng, Lai, Zhihui, Shen, Linlin

